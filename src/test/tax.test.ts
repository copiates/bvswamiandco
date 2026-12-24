import { describe, expect, it } from 'vitest';
import {
  calculateTax,
  emptyInputs,
  formatINR,
  slabTax,
  type TaxInputs,
} from '../lib/tax';

const base: TaxInputs = {
  ...emptyInputs,
  ageGroup: 'below60',
  metro: true,
};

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

describe('new regime FY 2026-27', () => {
  it('gives zero tax for taxable income up to ₹12,00,000 via 87A rebate', () => {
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
    // Salary ₹12,85,000 => taxable ₹12,10,000. Tax before relief is ₹61,500,
    // capped at income above ₹12L (₹10,000) + 4% cess = ₹10,400.
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 1_285_000 / 12,
    });
    expect(result.newRegime.taxableIncome).toBe(1_210_000);
    expect(result.newRegime.taxBeforeRebate).toBe(61_500);
    expect(result.newRegime.totalTax).toBe(10_400);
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
      deduction80C: 150_000,
      deduction80D: 25_000,
      deduction80TTA: 10_000,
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

describe('old regime', () => {
  it('applies HRA exemption, standard deduction and 80C', () => {
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 100_000,
      hraMonthly: 40_000,
      specialAllowanceMonthly: 10_000,
      rentMonthly: 30_000,
      deduction80C: 150_000,
    });
    // Basic 12L, HRA 4.8L, special 1.2L = 18L gross
    // HRA exemption = min(4.8L, 3.6L - 1.2L, 50% of 12L) = 2.4L
    // Taxable = 18L - 0.5L - 2.4L - 1.5L(80C) = 13.6L
    expect(result.oldRegime.taxableIncome).toBe(1_360_000);
    // 1,12,500 + 30% of 3.6L = 2,20,500; cess 8,820
    expect(result.oldRegime.taxBeforeRebate).toBe(220_500);
    expect(result.oldRegime.cess).toBe(8_820);
    expect(result.oldRegime.totalTax).toBe(229_320);
    expect(result.newRegime.totalTax).toBeLessThan(result.oldRegime.totalTax);
    expect(result.recommended).toBe('new');
  });

  it('uses 40% of basic for non-metro HRA exemption', () => {
    const result = calculateTax({
      ...base,
      metro: false,
      basicSalaryMonthly: 100_000,
      hraMonthly: 60_000,
      rentMonthly: 60_000,
    });
    // min(7.2L, 7.2L - 1.2L = 6L, 40% of 12L = 4.8L) = 4.8L
    expect(result.oldRegime.hraExemption).toBe(480_000);
  });

  it('gives 87A rebate up to ₹5L taxable income (both regimes zero)', () => {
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

  it('uses higher basic exemption for senior and super-senior citizens', () => {
    const senior = calculateTax({
      ...base,
      ageGroup: '60to80',
      basicSalaryMonthly: 3_500_000 / 12,
    });
    const superSenior = calculateTax({
      ...base,
      ageGroup: 'above80',
      basicSalaryMonthly: 3_500_000 / 12,
    });
    // taxable = 35L - 0.5L = 34.5L in both cases
    // Senior: 5% of 2L (10k) + 20% of 5L (1L) + 30% of 24.5L (7.35L) = 8.45L
    expect(senior.oldRegime.taxBeforeRebate).toBe(845_000);
    // Super senior: 20% of 5L (1L) + 30% of 24.5L (7.35L) = 8.35L
    expect(superSenior.oldRegime.taxBeforeRebate).toBe(835_000);
  });

  it('caps 80C, 80D and 80TTA at their limits', () => {
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 2_000_000 / 12,
      deduction80C: 300_000,
      deduction80D: 60_000,
      deduction80TTA: 30_000,
    });
    expect(result.oldRegime.otherDeductions).toBe(185_000);
  });

  it('applies surcharge for high income', () => {
    const result = calculateTax({
      ...base,
      basicSalaryMonthly: 6_000_000 / 12,
    });
    // Old: taxable 59.5L -> 1,12,500 + 30% of 49.5L = 15,97,500; surcharge 10% + cess
    expect(result.oldRegime.taxBeforeRebate).toBe(1_597_500);
    expect(result.oldRegime.surcharge).toBe(159_750);
    expect(result.oldRegime.totalTax).toBe(Math.round((1_597_500 + 159_750) * 1.04));
    // New regime surcharge capped at 25% and only above 50L / 1Cr / 2Cr
    const veryHigh = calculateTax({ ...base, basicSalaryMonthly: 60_000_000 / 12 });
    expect(veryHigh.newRegime.surcharge).toBeGreaterThan(0);
    expect(veryHigh.oldRegime.surcharge).toBeGreaterThan(veryHigh.newRegime.surcharge);
  });
});

describe('formatINR', () => {
  it('formats Indian numbering', () => {
    expect(formatINR(1234567)).toBe('₹12,34,567');
    expect(formatINR(0)).toBe('₹0');
  });
});
