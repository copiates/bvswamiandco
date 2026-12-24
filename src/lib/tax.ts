import {
  hraRateForCity,
  section126Limit,
  section153Limit,
  taxRules,
  type AgeGroup,
  type HraCityId,
  type RebateRule,
  type Regime,
  type Slab,
  type SurchargeBand,
} from '../content/taxRules';

export interface TaxInputs {
  ageGroup: AgeGroup;
  hraCity: HraCityId;
  /** Monthly */
  basicSalaryMonthly: number;
  /** Monthly */
  hraMonthly: number;
  /** Monthly */
  specialAllowanceMonthly: number;
  /** Annual */
  ltaAnnual: number;
  /** Monthly rent paid */
  rentMonthly: number;
  /** Annual */
  otherIncomeAnnual: number;
  /** Section 123 (old 80C), annual. Old regime only. */
  section123: number;
  /** Section 126 (old 80D), annual. Old regime only. */
  section126: number;
  /** Section 153 (old 80TTA/80TTB), annual. Old regime only. */
  section153: number;
  /** Other Chapter VI-A deductions, annual. Old regime only. */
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

/** Progressive slab tax on taxable income. */
export const slabTax = (taxableIncome: number, slabs: readonly Slab[]): number => {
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

const oldRegimeSlabs = (ageGroup: AgeGroup): Slab[] => {
  const exemption = taxRules.oldRegime.ageExemptions[ageGroup];
  return [
    { upTo: exemption, rate: 0 },
    ...taxRules.oldRegime.slabs.map((slab) => ({ ...slab })),
  ];
};

const surchargeBandFor = (
  taxableIncome: number,
  bands: readonly SurchargeBand[],
): SurchargeBand | undefined =>
  bands.find((band) => taxableIncome > band.above);

/**
 * Surcharge on tax after rebate, with marginal relief at each threshold so
 * that crossing a threshold never costs more than the additional income.
 */
const computeSurcharge = (
  taxableIncome: number,
  taxAfterRebate: number,
  bands: readonly SurchargeBand[],
  slabs: readonly Slab[],
): number => {
  const band = surchargeBandFor(taxableIncome, bands);
  if (!band) return 0;

  const normal = taxAfterRebate * band.rate;
  const threshold = band.above;
  const baseTaxAtThreshold = slabTax(threshold, slabs);
  // At exactly the threshold the lower (or nil) surcharge band applies.
  const lowerBand = surchargeBandFor(threshold, bands);
  const baseSurchargeAtThreshold = baseTaxAtThreshold * (lowerBand?.rate ?? 0);
  const ceiling =
    baseTaxAtThreshold +
    baseSurchargeAtThreshold +
    (taxableIncome - threshold);

  return Math.min(normal, Math.max(0, ceiling - taxAfterRebate));
};

const computeNewRegime = (
  grossIncome: number,
  salaryIncome: number,
): RegimeBreakdown => {
  const { standardDeduction: maxStandardDeduction, slabs, rebate: rebateRule, surcharge: bands } =
    taxRules.newRegime;

  const standardDeduction =
    salaryIncome > 0 ? Math.min(maxStandardDeduction, salaryIncome) : 0;
  const taxableIncome = Math.max(0, grossIncome - standardDeduction);
  const taxBeforeRebate = slabTax(taxableIncome, slabs);

  // Section 156 (old 87A) rebate: up to ₹60,000 when taxable income is up to
  // ₹12,00,000. Just above ₹12,00,000, marginal relief caps tax payable at the
  // amount by which income exceeds ₹12,00,000.
  let rebate = 0;
  if (taxableIncome <= rebateRule.threshold) {
    rebate = Math.min(taxBeforeRebate, rebateRule.maxAmount);
  } else if (rebateRule.marginalRelief) {
    rebate = Math.max(
      0,
      taxBeforeRebate - (taxableIncome - rebateRule.threshold),
    );
  }

  const taxAfterRebate = taxBeforeRebate - rebate;
  const surcharge = computeSurcharge(taxableIncome, taxAfterRebate, bands, slabs);
  const cess = (taxAfterRebate + surcharge) * taxRules.cessRate;
  const totalTax = Math.round(taxAfterRebate + surcharge + cess);

  return {
    grossIncome,
    standardDeduction,
    hraExemption: 0,
    otherDeductions: 0,
    taxableIncome: Math.round(taxableIncome),
    taxBeforeRebate: Math.round(taxBeforeRebate),
    rebate: Math.round(rebate),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax,
    effectiveRate: grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0,
  };
};

const applyOldRegimeRebate = (
  taxableIncome: number,
  taxBeforeRebate: number,
  rule: RebateRule,
): number => {
  if (taxableIncome > rule.threshold) return 0;
  return Math.min(taxBeforeRebate, rule.maxAmount);
};

const computeOldRegime = (
  inputs: TaxInputs,
  grossIncome: number,
  salaryIncome: number,
): RegimeBreakdown => {
  const {
    standardDeduction: maxStandardDeduction,
    rebate: rebateRule,
    surcharge: bands,
  } = taxRules.oldRegime;

  const basicAnnual = inputs.basicSalaryMonthly * 12;
  const hraAnnual = inputs.hraMonthly * 12;
  const rentAnnual = inputs.rentMonthly * 12;

  const standardDeduction =
    salaryIncome > 0 ? Math.min(maxStandardDeduction, salaryIncome) : 0;

  const hraRate = hraRateForCity(inputs.hraCity);
  const hraExemption =
    basicAnnual > 0 && hraAnnual > 0 && rentAnnual > 0
      ? Math.max(
          0,
          Math.min(
            hraAnnual,
            rentAnnual - taxRules.hra.basicDeductionRate * basicAnnual,
            hraRate * basicAnnual,
          ),
        )
      : 0;

  const chapterVIA =
    Math.min(taxRules.oldRegime.section123Limit, Math.max(0, inputs.section123)) +
    Math.min(section126Limit(inputs.ageGroup), Math.max(0, inputs.section126)) +
    Math.min(section153Limit(inputs.ageGroup), Math.max(0, inputs.section153)) +
    Math.max(0, inputs.otherDeductions);

  const taxableIncome = Math.max(
    0,
    grossIncome - standardDeduction - hraExemption - chapterVIA,
  );

  const slabs = oldRegimeSlabs(inputs.ageGroup);
  const taxBeforeRebate = slabTax(taxableIncome, slabs);
  const rebate = applyOldRegimeRebate(taxableIncome, taxBeforeRebate, rebateRule);
  const taxAfterRebate = taxBeforeRebate - rebate;
  const surcharge = computeSurcharge(taxableIncome, taxAfterRebate, bands, slabs);
  const cess = (taxAfterRebate + surcharge) * taxRules.cessRate;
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
 * Estimates income tax for resident individuals for Tax Year 2026-27 under
 * both regimes. Indicative only: excludes special-rate income such as capital
 * gains, employer NPS contributions and professional tax.
 */
export const calculateTax = (inputs: TaxInputs): TaxResult => {
  const salaryIncome =
    (inputs.basicSalaryMonthly +
      inputs.hraMonthly +
      inputs.specialAllowanceMonthly) *
      12 +
    inputs.ltaAnnual;
  const grossIncome =
    Math.max(0, salaryIncome) + Math.max(0, inputs.otherIncomeAnnual);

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
  hraCity: 'bengaluru',
  basicSalaryMonthly: 0,
  hraMonthly: 0,
  specialAllowanceMonthly: 0,
  ltaAnnual: 0,
  rentMonthly: 0,
  otherIncomeAnnual: 0,
  section123: 0,
  section126: 0,
  section153: 0,
  otherDeductions: 0,
};

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export const formatINR = (value: number) =>
  `₹${inrFormatter.format(Math.round(value))}`;
