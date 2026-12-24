export type AgeGroup = 'below60' | '60to80' | 'above80';
export type Regime = 'old' | 'new';

export interface TaxInputs {
  ageGroup: AgeGroup;
  metro: boolean;
  /** Monthly */
  basicSalaryMonthly: number;
  /** Monthly */
  hraMonthly: number;
  /** Monthly */
  specialAllowanceMonthly: number;
  /** Annual (taxable) */
  ltaAnnual: number;
  /** Monthly rent paid */
  rentMonthly: number;
  /** Annual */
  otherIncomeAnnual: number;
  /** Old-regime deductions (annual) */
  deduction80C: number;
  deduction80D: number;
  deduction80TTA: number;
  otherDeductions: number;
}

export interface RegimeBreakdown {
  grossIncome: number;
  standardDeduction: number;
  hraExemption: number;
  otherDeductions: number;
  taxableIncome: number;
  taxBeforeRebate: number;
  rebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
}

export interface TaxResult {
  oldRegime: RegimeBreakdown;
  newRegime: RegimeBreakdown;
  recommended: Regime;
  savings: number;
}

interface Slab {
  upTo: number;
  rate: number;
}

const NEW_REGIME_SLABS: Slab[] = [
  { upTo: 400_000, rate: 0 },
  { upTo: 800_000, rate: 0.05 },
  { upTo: 1_200_000, rate: 0.1 },
  { upTo: 1_600_000, rate: 0.15 },
  { upTo: 2_000_000, rate: 0.2 },
  { upTo: 2_400_000, rate: 0.25 },
  { upTo: Number.POSITIVE_INFINITY, rate: 0.3 },
];

const oldRegimeSlabs = (ageGroup: AgeGroup): Slab[] => {
  const exemption =
    ageGroup === 'above80' ? 500_000 : ageGroup === '60to80' ? 300_000 : 250_000;
  return [
    { upTo: exemption, rate: 0 },
    { upTo: 500_000, rate: 0.05 },
    { upTo: 1_000_000, rate: 0.2 },
    { upTo: Number.POSITIVE_INFINITY, rate: 0.3 },
  ];
};

/** Progressive slab tax on taxable income. */
export const slabTax = (taxableIncome: number, slabs: Slab[]): number => {
  let tax = 0;
  let lower = 0;
  for (const slab of slabs) {
    if (taxableIncome <= lower) break;
    const upper = Math.min(taxableIncome, slab.upTo);
    tax += (upper - lower) * slab.rate;
    lower = slab.upTo;
  }
  return tax;
};

const SURCHARGE_THRESHOLDS = [5_000_000, 10_000_000, 20_000_000, 50_000_000];

const surchargeRate = (taxableIncome: number, regime: Regime): number => {
  if (taxableIncome > 50_000_000) return regime === 'old' ? 0.37 : 0.25;
  if (taxableIncome > 20_000_000) return 0.25;
  if (taxableIncome > 10_000_000) return 0.15;
  if (taxableIncome > 5_000_000) return 0.1;
  return 0;
};

/**
 * Surcharge on tax after rebate, with marginal relief at each threshold so
 * that crossing a threshold never costs more than the additional income.
 */
const computeSurcharge = (
  taxableIncome: number,
  taxAfterRebate: number,
  regime: Regime,
  slabs: Slab[],
): number => {
  const rate = surchargeRate(taxableIncome, regime);
  if (rate === 0) return 0;
  const normal = taxAfterRebate * rate;
  const threshold = SURCHARGE_THRESHOLDS.find((limit) => taxableIncome > limit);
  if (!threshold) return normal;
  const baseTaxAtThreshold = slabTax(threshold, slabs);
  const baseSurchargeRate = surchargeRate(threshold, regime);
  const ceiling =
    baseTaxAtThreshold * (1 + baseSurchargeRate) + (taxableIncome - threshold);
  return Math.min(normal, Math.max(0, ceiling - taxAfterRebate));
};

const computeNewRegime = (grossIncome: number, salaryIncome: number): RegimeBreakdown => {
  const standardDeduction = salaryIncome > 0 ? Math.min(75_000, salaryIncome) : 0;
  const taxableIncome = Math.max(0, grossIncome - standardDeduction);

  const taxBeforeRebate = slabTax(taxableIncome, NEW_REGIME_SLABS);

  // Section 87A rebate: up to ₹60,000 when taxable income ≤ ₹12,00,000.
  // Just above the threshold, marginal relief caps tax payable at the income
  // exceeding ₹12,00,000.
  let rebate = 0;
  if (taxableIncome <= 1_200_000) {
    rebate = Math.min(taxBeforeRebate, 60_000);
  } else {
    rebate = Math.max(0, taxBeforeRebate - (taxableIncome - 1_200_000));
  }

  const taxAfterRebate = taxBeforeRebate - rebate;
  const surcharge = computeSurcharge(taxableIncome, taxAfterRebate, 'new', NEW_REGIME_SLABS);
  const cess = (taxAfterRebate + surcharge) * 0.04;
  const totalTax = Math.round(taxAfterRebate + surcharge + cess);

  return {
    grossIncome,
    standardDeduction,
    hraExemption: 0,
    otherDeductions: 0,
    taxableIncome,
    taxBeforeRebate: Math.round(taxBeforeRebate),
    rebate: Math.round(rebate),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax,
    effectiveRate: grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0,
  };
};

const computeOldRegime = (inputs: TaxInputs, grossIncome: number, salaryIncome: number): RegimeBreakdown => {
  const basicAnnual = inputs.basicSalaryMonthly * 12;
  const hraAnnual = inputs.hraMonthly * 12;
  const rentAnnual = inputs.rentMonthly * 12;

  const standardDeduction = salaryIncome > 0 ? Math.min(50_000, salaryIncome) : 0;

  const hraExemption =
    basicAnnual > 0 && hraAnnual > 0 && rentAnnual > 0
      ? Math.max(
          0,
          Math.min(
            hraAnnual,
            rentAnnual - 0.1 * basicAnnual,
            (inputs.metro ? 0.5 : 0.4) * basicAnnual,
          ),
        )
      : 0;

  const chapterVIA =
    Math.min(150_000, Math.max(0, inputs.deduction80C)) +
    Math.min(25_000, Math.max(0, inputs.deduction80D)) +
    Math.min(10_000, Math.max(0, inputs.deduction80TTA)) +
    Math.max(0, inputs.otherDeductions);

  const taxableIncome = Math.max(
    0,
    grossIncome - standardDeduction - hraExemption - chapterVIA,
  );

  const slabs = oldRegimeSlabs(inputs.ageGroup);
  const taxBeforeRebate = slabTax(taxableIncome, slabs);

  // Section 87A rebate (old regime): up to ₹12,500 when taxable income ≤ ₹5,00,000.
  const rebate =
    taxableIncome <= 500_000 ? Math.min(taxBeforeRebate, 12_500) : 0;

  const taxAfterRebate = taxBeforeRebate - rebate;
  const surcharge = computeSurcharge(taxableIncome, taxAfterRebate, 'old', slabs);
  const cess = (taxAfterRebate + surcharge) * 0.04;
  const totalTax = Math.round(taxAfterRebate + surcharge + cess);

  return {
    grossIncome,
    standardDeduction,
    hraExemption: Math.round(hraExemption),
    otherDeductions: Math.round(chapterVIA),
    taxableIncome: Math.round(taxableIncome),
    taxBeforeRebate: Math.round(taxBeforeRebate),
    rebate: Math.round(rebate),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax,
    effectiveRate: grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0,
  };
};

/**
 * Estimates income tax for resident individuals for FY 2026-27 (AY 2027-28)
 * under both regimes. The calculation is indicative and excludes special-rate
 * income (e.g. capital gains) and employer NPS contributions.
 */
export const calculateTax = (inputs: TaxInputs): TaxResult => {
  const salaryIncome =
    (inputs.basicSalaryMonthly +
      inputs.hraMonthly +
      inputs.specialAllowanceMonthly) *
      12 +
    inputs.ltaAnnual;
  const grossIncome = Math.max(0, salaryIncome) + Math.max(0, inputs.otherIncomeAnnual);

  const oldRegime = computeOldRegime(inputs, grossIncome, salaryIncome);
  const newRegime = computeNewRegime(grossIncome, salaryIncome);
  const recommended: Regime =
    newRegime.totalTax <= oldRegime.totalTax ? 'new' : 'old';

  return {
    oldRegime,
    newRegime,
    recommended,
    savings: Math.abs(newRegime.totalTax - oldRegime.totalTax),
  };
};

export const emptyInputs: TaxInputs = {
  ageGroup: 'below60',
  metro: true,
  basicSalaryMonthly: 0,
  hraMonthly: 0,
  specialAllowanceMonthly: 0,
  ltaAnnual: 0,
  rentMonthly: 0,
  otherIncomeAnnual: 0,
  deduction80C: 0,
  deduction80D: 0,
  deduction80TTA: 0,
  otherDeductions: 0,
};

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export const formatINR = (value: number) =>
  `₹${inrFormatter.format(Math.round(value))}`;
