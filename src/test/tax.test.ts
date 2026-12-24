import { describe, expect, it } from 'vitest';
import {
  calculateTax,
  emptyInputs,
  formatINR,
  slabTax,
  type TaxInputs,
} from '../lib/tax';
import {
  hraRateForCity,
  section126Limit,
  section153Limit,
  taxRules,
  taxYearLabel,
} from '../content/taxRules';

const base: TaxInputs = {
  ...emptyInputs,
  ageGroup: 'below60',
  hraCity: 'bengaluru',
};

describe('tax rules configuration (Tax Year 2026-27)', () => {
  it('uses the Tax Year 2026-27 label and new section numbers', () => {
    expect(taxYearLabel).toBe('Tax Year 2026-27');
    expect(taxRules.newRegime.rebate.section).toBe('156');
    expect(taxRules.newRegime.rebate.oldSection).toBe('87A');
  });

  it('gives 50% HRA to the eight Rule 279 cities and 40% elsewhere', () => {
    for (const city of [
      'bengaluru',
      'hyderabad',
      'pune',
      'ahmedabad',
      'delhi',
      'mumbai',
      'kolkata',
      'chennai',
    ] as const) {
      expect(hraRateForCity(city)).toBe(0.5);
    }
    expect(hraRateForCity('other')).toBe(0.4);
  });

  it('uses senior citizen limits for section 126 (80D) and section 153 (80TTA/80TTB)', () => {
    expect(section126Limit('below60')).toBe(25_000);
    expect(section126Limit('60to80')).toBe(50_000);
    expect(section126Limit('above80')).toBe(50_000);
    expect(section153Limit('below60')).toBe(10_000);
    expect(section153Limit('60to80')).toBe(50_000);
    expect(section153Limit('above80')).toBe(50_000);
  });
});

describe('slabTax', () => {
  it('applies progressive slabs', () => {
    const slabs = [
      { upTo: 400_000, rate: 0 },
      { upTo: 800_000, rate: 0.05 },
      { upTo: 1_200_000, rate: 0.1 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.15 },
    ];
    expect(slabTax(400_000, slabs)).toBe(0);
    expect(slabTax(500_000, slabs)).toBe(5_000);
    expect(slabTax(1_200_000, slabs)).toBe(60_000);
    expect(slabTax(1_300_000, slabs)).toBe(75_000);
  });
});

describe('new regime — Tax Year 2026-27', () => {
  it('gives zero tax for taxable income up to ₹12,00,000 via section 156 rebate', () => {
    // Salary ₹12,75,000 with ₹75,000 standard deduction => taxable ₹12,00,000
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 1_275_000 / 12,
    });
    expect(result.newRegime.taxableIncome).toBe(1_200_000);
    expect(result.newRegime.totalTax).toBe(0);
    expect(result.newRegime.rebate).toBe(60_000);
  });

  it('gives marginal relief just above ₹12,00,000 taxable income', () => {
    // Salary ₹12,85,000 => taxable ₹12,10,000. Slab tax is ₹61,500, capped
    // at income above ₹12L (₹10,000) + 4% cess = ₹10,400.
    const at = (gross: number) =>
      calculateTax({ ...base, basicSalaryMonthly: gross / 12 }).newRegime;
    const above = at(1_285_000);
    expect(above.taxableIncome).toBe(1_210_000);
    expect(above.taxBeforeRebate).toBe(61_500);
    expect(above.totalTax).toBe(10_400);
    // ₹12,01,000 taxable => ceiling ₹1,000; at ₹12,00,000 tax is nil.
    const barelyAbove = at(1_276_000);
    expect(barelyAbove.taxableIncome).toBe(1_201_000);
    expect(barelyAbove.totalTax).toBe(Math.round(1_000 * 1.04));
    // In the marginal-relief band tax is capped at income above ₹12L:
    // taxable ₹12,15,000 => tax ₹15,000 + 4% cess = ₹15,600.
    const inBand = at(1_290_000);
    expect(inBand.taxableIncome).toBe(1_215_000);
    expect(inBand.taxBeforeRebate).toBe(62_250);
    expect(inBand.rebate).toBe(47_250);
    expect(inBand.totalTax).toBe(Math.round(15_000 * 1.04));
    // Once the excess exceeds slab tax, normal slab tax applies with no rebate:
    // taxable ₹12,80,000 => slab tax ₹72,000; excess ₹80,000.
    const later = at(1_355_000);
    expect(later.taxableIncome).toBe(1_280_000);
    expect(later.taxBeforeRebate).toBe(72_000);
    expect(later.rebate).toBe(0);
    expect(later.totalTax).toBe(Math.round(72_000 * 1.04));
  });

  it('computes slabs, cess and standard deduction for a ₹20L salary', () => {
    const result = calculateTax({ ...base, basicSalaryMonthly: 2_000_000 / 12 });
    expect(result.newRegime.standardDeduction).toBe(75_000);
    expect(result.newRegime.taxableIncome).toBe(1_925_000);
    // 20,000 + 40,000 + 60,000 + 65,000 = 1,85,000; cess 4% = 7,400
    expect(result.newRegime.taxBeforeRebate).toBe(185_000);
    expect(result.newRegime.rebate).toBe(0);
    expect(result.newRegime.cess).toBe(7_400);
    expect(result.newRegime.totalTax).toBe(192_400);
  });

  it('ignores old-regime deductions but taxes HRA in the new regime', () => {
    const common = {
      ...base,
      basicSalaryMonthly: 2_000_000 / 12,
      rentMonthly: 50_000,
      hraMonthly: 30_000,
    };
    const withoutDeductions = calculateTax(common);
    const withDeductions = calculateTax({
      ...common,
      section123: 150_000,
      section126: 50_000,
      section153: 50_000,
      otherDeductions: 25_000,
    });
    // Gross = 20L salary + 3.6L HRA = 23.6L; std deduction 75k => taxable 22.85L
    expect(withDeductions.newRegime.taxableIncome).toBe(2_285_000);
    // 20k + 40k + 60k + 80k + 25% of 2.85L = 2,71,250; cess 4% = 10,850
    expect(withDeductions.newRegime.totalTax).toBe(282_100);
    expect(withDeductions.newRegime.totalTax).toBe(withoutDeductions.newRegime.totalTax);
    expect(withDeductions.oldRegime.totalTax).toBeLessThan(
      withoutDeductions.oldRegime.totalTax,
    );
  });
});

describe('old regime — deductions, HRA and age groups', () => {
  it('applies HRA exemption, standard deduction and section 123 (80C)', () => {
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 100_000,
      hraMonthly: 40_000,
      specialAllowanceMonthly: 10_000,
      rentMonthly: 30_000,
      section123: 150_000,
    });
    // Basic 12L, HRA 4.8L, special 1.2L = 18L gross
    // HRA exemption (Bengaluru = 50%) = min(4.8L, 3.6L - 1.2L, 50% of 12L) = 2.4L
    // Taxable = 18L - 0.5L - 2.4L - 1.5L = 13.6L
    expect(result.oldRegime.taxableIncome).toBe(1_360_000);
    // 1,12,500 + 30% of 3.6L = 2,20,500; cess 8,820
    expect(result.oldRegime.taxBeforeRebate).toBe(220_500);
    expect(result.oldRegime.cess).toBe(8_820);
    expect(result.oldRegime.totalTax).toBe(229_320);
    expect(result.newRegime.totalTax).toBeLessThan(result.oldRegime.totalTax);
    expect(result.recommended).toBe('new');
  });

  it('gives Bengaluru the 50% HRA limit and other cities 40%', () => {
    const common = {
      ...base,
      basicSalaryMonthly: 100_000,
      hraMonthly: 60_000,
      rentMonthly: 60_000,
    };
    // 50% of 12L = 6L; rent - 10% basic = 6L; HRA = 7.2L => exemption 6L
    expect(calculateTax({ ...common, hraCity: 'bengaluru' }).oldRegime.hraExemption).toBe(600_000);
    // 40% of 12L = 4.8L => exemption 4.8L
    expect(calculateTax({ ...common, hraCity: 'other' }).oldRegime.hraExemption).toBe(480_000);
    for (const city of ['hyderabad', 'pune', 'ahmedabad', 'delhi', 'mumbai', 'kolkata', 'chennai'] as const) {
      expect(calculateTax({ ...common, hraCity: city }).oldRegime.hraExemption).toBe(600_000);
    }
  });

  it('gives section 156 (87A) rebate up to ₹5L taxable income', () => {
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 550_000 / 12,
    });
    // Old: taxable = 5.5L - 0.5L = 5L; tax = 12,500; rebate = 12,500
    expect(result.oldRegime.taxableIncome).toBe(500_000);
    expect(result.oldRegime.rebate).toBe(12_500);
    expect(result.oldRegime.totalTax).toBe(0);
    // New: taxable = 5.5L - 75k = 4.75L; tax = 3,750; rebate = 3,750
    expect(result.newRegime.taxableIncome).toBe(475_000);
    expect(result.newRegime.rebate).toBe(3_750);
    expect(result.newRegime.totalTax).toBe(0);
    expect(result.savings).toBe(0);
    expect(result.recommended).toBe('new');
  });

  it('uses 2.5L / 3L / 5L basic exemption for each age group', () => {
    const at = (ageGroup: TaxInputs['ageGroup'], gross: number) =>
      calculateTax({
        ...base,
        ageGroup,
        basicSalaryMonthly: gross / 12,
      }).oldRegime;
    // Salary 5.5L => taxable 5L for all age groups
    expect(at('below60', 550_000).taxableIncome).toBe(500_000);
    expect(at('60to80', 550_000).taxableIncome).toBe(500_000);
    expect(at('above80', 550_000).taxableIncome).toBe(500_000);
    // Taxable 5L: below60 slab tax = 12,500; 60-80 = 5% of 2L = 10,000;
    // above80 = 0 (exemption 5L)
    expect(at('below60', 550_000).taxBeforeRebate).toBe(12_500);
    expect(at('60to80', 550_000).taxBeforeRebate).toBe(10_000);
    expect(at('above80', 550_000).taxBeforeRebate).toBe(0);
    // Taxable 10L: below60 = 1,12,500; 60-80 = 10k + 1L = 1,10,000;
    // above80 = 20% of 5L = 1,00,000
    const tenLakh = (ageGroup: TaxInputs['ageGroup']) =>
      at(ageGroup, 1_000_000 + 50_000).taxBeforeRebate;
    expect(tenLakh('below60')).toBe(112_500);
    expect(tenLakh('60to80')).toBe(110_000);
    expect(tenLakh('above80')).toBe(100_000);
  });

  it('uses senior citizen section 126 (80D) and section 153 limits', () => {
    const common = {
      ...base,
      basicSalaryMonthly: 2_000_000 / 12,
      section123: 150_000,
      section126: 60_000,
      section153: 60_000,
    };
    // Below 60: 1.5L + 25k + 10k = 1,85,000
    expect(calculateTax({ ...common, ageGroup: 'below60' }).oldRegime.otherDeductions).toBe(185_000);
    // Senior (60-80): 1.5L + 50k + 50k = 2,50,000
    expect(calculateTax({ ...common, ageGroup: '60to80' }).oldRegime.otherDeductions).toBe(250_000);
    // Super senior (80+): same 50k + 50k limits
    expect(calculateTax({ ...common, ageGroup: 'above80' }).oldRegime.otherDeductions).toBe(250_000);
  });

  it('caps section 123 (80C) at ₹1,50,000', () => {
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 2_000_000 / 12,
      section123: 300_000,
    });
    expect(result.oldRegime.otherDeductions).toBe(150_000);
  });

  it('applies surcharge and marginal relief just above ₹50,00,000', () => {
    // Old regime, below 60, no HRA, no deductions:
    // gross 51,00,000 => taxable 50,50,000 (50k standard deduction)
    const oldResult = calculateTax({
      ...base,
      basicSalaryMonthly: 5_100_000 / 12,
    });
    expect(oldResult.oldRegime.taxableIncome).toBe(5_050_000);
    // Normal slab tax at 50.5L: 1,12,500 + 30% of 40.5L = 13,27,500
    expect(oldResult.oldRegime.taxBeforeRebate).toBe(1_327_500);
    // Normal 10% surcharge is 1,32,750, but marginal relief caps total tax +
    // surcharge at tax at 50L (13,12,500) + excess income (50,000) = 13,62,500.
    expect(oldResult.oldRegime.surcharge).toBe(35_000);
    expect(oldResult.oldRegime.cess).toBe(Math.round((1_327_500 + 35_000) * 0.04));
    expect(oldResult.oldRegime.totalTax).toBe(
      Math.round((1_327_500 + 35_000) * 1.04),
    );

    // New regime: gross 51,00,000 => taxable 50,25,000; slab tax:
    // 20k+40k+60k+80k+1L+ (50.25-24=26.25L * 30% = 7,87,500) = 10,87,500
    const newResult = calculateTax({
      ...base,
      basicSalaryMonthly: 5_100_000 / 12,
    }).newRegime;
    expect(newResult.taxableIncome).toBe(5_025_000);
    expect(newResult.taxBeforeRebate).toBe(1_087_500);
    // Ceiling = tax at 50L (10,80,000) + 25,000 = 11,05,000
    expect(newResult.surcharge).toBe(17_500);
    expect(newResult.totalTax).toBe(
      Math.round((1_087_500 + 17_500) * 1.04),
    );
  });

  it('applies higher surcharge bands for old regime above ₹5 crore', () => {
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 60_000_000 / 12,
    });
    // Gross 6Cr => taxable 5.995Cr; old surcharge 37%, new capped at 25%.
    expect(result.oldRegime.surcharge).toBeGreaterThan(0);
    expect(result.newRegime.surcharge).toBeGreaterThan(0);
    expect(result.oldRegime.surcharge / result.oldRegime.taxBeforeRebate).toBeCloseTo(0.37, 2);
    expect(result.newRegime.surcharge / result.newRegime.taxBeforeRebate).toBeCloseTo(0.25, 2);
  });
});

describe('formatINR', () => {
  it('formats Indian numbering', () => {
    expect(formatINR(1234567)).toBe('₹12,34,567');
    expect(formatINR(0)).toBe('₹0');
  });
});
