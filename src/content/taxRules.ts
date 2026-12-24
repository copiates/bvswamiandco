/**
 * Income tax rules for Tax Year 2026-27 (Income-tax Act, 2025 as amended by
 * the Finance Act, 2026; Income-tax Rules, 2026).
 *
 * Sources checked on 25 December 2026:
 * - Income-tax Act, 2025 (as amended by Finance Act, 2026), incometaxindia.gov.in
 * - Section 153 (old 80TTA / 80TTB), notified text: indiankanoon.org/doc/104532829/
 * - Rule 279, Income-tax Rules, 2026 (HRA 50% cities)
 * - Budget 2026 kept slabs, standard deduction, rebate and surcharge unchanged
 *
 * Every number the calculator uses lives in this file so it is easy to audit
 * and update when the law changes.
 */

export type AgeGroup = 'below60' | '60to80' | 'above80';
export type Regime = 'old' | 'new';

export interface Slab {
  upTo: number;
  rate: number;
}

export interface SurchargeBand {
  /** Applies when taxable income exceeds this amount. */
  above: number;
  rate: number;
}

export interface RebateRule {
  section: string;
  oldSection: string;
  maxAmount: number;
  /** Maximum taxable income for the full rebate. */
  threshold: number;
  marginalRelief: boolean;
}

export type HraCityId =
  | 'bengaluru'
  | 'hyderabad'
  | 'pune'
  | 'ahmedabad'
  | 'delhi'
  | 'mumbai'
  | 'kolkata'
  | 'chennai'
  | 'other';

export const taxYearLabel = 'Tax Year 2026-27';

/** 50% HRA cities under Rule 279 of the Income-tax Rules, 2026. */
export const hraCities: Array<{ id: HraCityId; label: string; rate: number }> = [
  { id: 'bengaluru', label: 'Bengaluru', rate: 0.5 },
  { id: 'hyderabad', label: 'Hyderabad', rate: 0.5 },
  { id: 'pune', label: 'Pune', rate: 0.5 },
  { id: 'ahmedabad', label: 'Ahmedabad', rate: 0.5 },
  { id: 'delhi', label: 'Delhi', rate: 0.5 },
  { id: 'mumbai', label: 'Mumbai', rate: 0.5 },
  { id: 'kolkata', label: 'Kolkata', rate: 0.5 },
  { id: 'chennai', label: 'Chennai', rate: 0.5 },
  { id: 'other', label: 'Any other city', rate: 0.4 },
];

export const taxRules = {
  taxYearLabel,
  cessRate: 0.04,
  seniorCitizen: {
    /** Senior citizens (60 to 80) and super senior citizens (80+). */
    minAgeGroup: ['60to80', 'above80'] as AgeGroup[],
    section126_80D: 50_000,
    section153_interestDeposits: 50_000,
  },
  nonSenior: {
    section126_80D: 25_000,
    section153_interestSavings: 10_000,
  },
  newRegime: {
    standardDeduction: 75_000,
    // Section 202 (old 115BAC) slabs.
    slabs: [
      { upTo: 400_000, rate: 0 },
      { upTo: 800_000, rate: 0.05 },
      { upTo: 1_200_000, rate: 0.1 },
      { upTo: 1_600_000, rate: 0.15 },
      { upTo: 2_000_000, rate: 0.2 },
      { upTo: 2_400_000, rate: 0.25 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.3 },
    ] as Slab[],
    rebate: {
      section: '156',
      oldSection: '87A',
      maxAmount: 60_000,
      threshold: 1_200_000,
      marginalRelief: true,
    } satisfies RebateRule,
    // New regime surcharge is capped at 25% (no 37% band).
    surcharge: [
      { above: 50_000_000, rate: 0.25 },
      { above: 20_000_000, rate: 0.25 },
      { above: 10_000_000, rate: 0.15 },
      { above: 5_000_000, rate: 0.1 },
    ] as SurchargeBand[],
  },
  oldRegime: {
    standardDeduction: 50_000,
    /** Section 123 (old 80C) limit. */
    section123Limit: 150_000,
    // Basic exemption limit by age group.
    ageExemptions: {
      below60: 250_000,
      '60to80': 300_000,
      above80: 500_000,
    } as Record<AgeGroup, number>,
    // Applied on taxable income above the age-based exemption limit.
    slabs: [
      { upTo: 500_000, rate: 0.05 },
      { upTo: 1_000_000, rate: 0.2 },
      { upTo: Number.POSITIVE_INFINITY, rate: 0.3 },
    ] as Slab[],
    rebate: {
      section: '156',
      oldSection: '87A',
      maxAmount: 12_500,
      threshold: 500_000,
      marginalRelief: false,
    } satisfies RebateRule,
    surcharge: [
      { above: 50_000_000, rate: 0.37 },
      { above: 20_000_000, rate: 0.25 },
      { above: 10_000_000, rate: 0.15 },
      { above: 5_000_000, rate: 0.1 },
    ] as SurchargeBand[],
  },
  hra: {
    cities: hraCities,
    /** Rent paid in excess of 10% of basic salary is exemptible. */
    basicDeductionRate: 0.1,
  },
} as const;

export const isSeniorCitizen = (ageGroup: AgeGroup) =>
  (taxRules.seniorCitizen.minAgeGroup as readonly AgeGroup[]).includes(ageGroup);

export const hraRateForCity = (city: HraCityId) =>
  hraCities.find((item) => item.id === city)?.rate ?? 0.4;

export const section126Limit = (ageGroup: AgeGroup) =>
  isSeniorCitizen(ageGroup)
    ? taxRules.seniorCitizen.section126_80D
    : taxRules.nonSenior.section126_80D;

export const section153Limit = (ageGroup: AgeGroup) =>
  isSeniorCitizen(ageGroup)
    ? taxRules.seniorCitizen.section153_interestDeposits
    : taxRules.nonSenior.section153_interestSavings;
