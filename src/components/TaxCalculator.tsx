import { useMemo, useState } from 'react';
import {
  calculateTax,
  emptyInputs,
  formatINR,
  type AgeGroup,
  type Regime,
  type RegimeBreakdown,
  type TaxInputs,
} from '../lib/tax';
import { CalculatorIcon, CheckIcon, SparklesIcon } from './Icons';

interface NumberFieldProps {
  id: string;
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  suffix: string;
  placeholder?: string;
}

function NumberField({
  id,
  label,
  hint,
  value,
  onChange,
  suffix,
  placeholder = '0',
}: NumberFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
        {hint && <span className="field__hint">{hint}</span>}
      </label>
      <div className="field__control">
        <span className="field__prefix" aria-hidden="true">
          ₹
        </span>
        <input
          id={id}
          type="number"
          min={0}
          step={1000}
          inputMode="numeric"
          value={value === 0 ? '' : value}
          placeholder={placeholder}
          onChange={(event) => {
            const parsed = Number(event.target.value);
            onChange(Number.isFinite(parsed) && parsed > 0 ? parsed : 0);
          }}
        />
        <span className="field__suffix">{suffix}</span>
      </div>
    </div>
  );
}

const defaultInputs: TaxInputs = {
  ...emptyInputs,
  ageGroup: 'below60',
  metro: true,
};

const comparisonRows: Array<{
  label: string;
  getValue: (breakdown: RegimeBreakdown) => number;
  negative?: boolean;
}> = [
  { label: 'Gross income', getValue: (b) => b.grossIncome },
  { label: 'Standard deduction', getValue: (b) => b.standardDeduction, negative: true },
  { label: 'HRA exemption', getValue: (b) => b.hraExemption, negative: true },
  { label: 'Chapter VI-A deductions', getValue: (b) => b.otherDeductions, negative: true },
  { label: 'Taxable income', getValue: (b) => b.taxableIncome },
  { label: 'Tax before rebate', getValue: (b) => b.taxBeforeRebate },
  { label: 'Rebate u/s 87A', getValue: (b) => b.rebate, negative: true },
  { label: 'Surcharge', getValue: (b) => b.surcharge },
  { label: 'Health & education cess (4%)', getValue: (b) => b.cess },
  { label: 'Total tax payable', getValue: (b) => b.totalTax },
];

export function TaxCalculator() {
  const [inputs, setInputs] = useState<TaxInputs>(defaultInputs);
  const result = useMemo(() => calculateTax(inputs), [inputs]);

  const update = <K extends keyof TaxInputs>(key: K, value: TaxInputs[K]) =>
    setInputs((prev) => ({ ...prev, [key]: value }));

  const hasIncome =
    result.oldRegime.grossIncome > 0 || result.newRegime.grossIncome > 0;

  const setAge = (ageGroup: AgeGroup) => update('ageGroup', ageGroup);

  return (
    <div className="tax-calculator">
      <div className="tax-calculator__form">
        <div className="card">
          <div className="card__head">
            <span className="card__icon">
              <CalculatorIcon />
            </span>
            <div>
              <h2>Your details</h2>
              <p>All amounts in Indian rupees (₹).</p>
            </div>
          </div>

          <fieldset className="field-group">
            <legend>Personal details</legend>
            <div className="field-row">
              <div className="field">
                <label htmlFor="age-group" className="field__label">
                  Age group
                </label>
                <select
                  id="age-group"
                  value={inputs.ageGroup}
                  onChange={(event) => setAge(event.target.value as AgeGroup)}
                >
                  <option value="below60">Below 60 years</option>
                  <option value="60to80">60 to 80 years (Senior citizen)</option>
                  <option value="above80">Above 80 years (Super senior)</option>
                </select>
              </div>
              <div className="field">
                <span className="field__label">Rent location</span>
                <div className="segmented" role="group" aria-label="Rent location">
                  <button
                    type="button"
                    className={inputs.metro ? 'is-active' : ''}
                    aria-pressed={inputs.metro}
                    onClick={() => update('metro', true)}
                  >
                    Metro
                  </button>
                  <button
                    type="button"
                    className={!inputs.metro ? 'is-active' : ''}
                    aria-pressed={!inputs.metro}
                    onClick={() => update('metro', false)}
                  >
                    Non-metro
                  </button>
                </div>
                <p className="field__note">
                  Metro: Delhi, Mumbai, Kolkata or Chennai (for HRA exemption).
                </p>
              </div>
            </div>
          </fieldset>

          <fieldset className="field-group">
            <legend>Salary &amp; income</legend>
            <div className="field-grid">
              <NumberField
                id="basic-salary"
                label="Basic salary"
                value={inputs.basicSalaryMonthly}
                onChange={(value) => update('basicSalaryMonthly', value)}
                suffix="/ month"
              />
              <NumberField
                id="hra"
                label="HRA received"
                value={inputs.hraMonthly}
                onChange={(value) => update('hraMonthly', value)}
                suffix="/ month"
              />
              <NumberField
                id="special-allowance"
                label="Special allowance"
                value={inputs.specialAllowanceMonthly}
                onChange={(value) => update('specialAllowanceMonthly', value)}
                suffix="/ month"
              />
              <NumberField
                id="rent"
                label="Rent paid"
                hint="Old regime only"
                value={inputs.rentMonthly}
                onChange={(value) => update('rentMonthly', value)}
                suffix="/ month"
              />
              <NumberField
                id="lta"
                label="LTA"
                value={inputs.ltaAnnual}
                onChange={(value) => update('ltaAnnual', value)}
                suffix="/ year"
              />
              <NumberField
                id="other-income"
                label="Other income"
                hint="Interest, etc."
                value={inputs.otherIncomeAnnual}
                onChange={(value) => update('otherIncomeAnnual', value)}
                suffix="/ year"
              />
            </div>
          </fieldset>

          <fieldset className="field-group">
            <legend>Deductions &amp; exemptions (old regime only)</legend>
            <div className="field-grid">
              <NumberField
                id="deduction-80c"
                label="Section 80C"
                hint="Max ₹1,50,000"
                value={inputs.deduction80C}
                onChange={(value) => update('deduction80C', value)}
                suffix="/ year"
              />
              <NumberField
                id="deduction-80d"
                label="Section 80D"
                hint="Max ₹25,000"
                value={inputs.deduction80D}
                onChange={(value) => update('deduction80D', value)}
                suffix="/ year"
              />
              <NumberField
                id="deduction-80tta"
                label="Section 80TTA"
                hint="Max ₹10,000"
                value={inputs.deduction80TTA}
                onChange={(value) => update('deduction80TTA', value)}
                suffix="/ year"
              />
              <NumberField
                id="other-deductions"
                label="Other deductions"
                value={inputs.otherDeductions}
                onChange={(value) => update('otherDeductions', value)}
                suffix="/ year"
              />
            </div>
            <p className="field__note">
              HRA exemption and Chapter VI-A deductions are not available under
              the new tax regime.
            </p>
          </fieldset>

          <div className="tax-calculator__form-actions">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => setInputs(defaultInputs)}
            >
              Reset values
            </button>
            <p className="field__note">
              Results update automatically as you type.
            </p>
          </div>
        </div>
      </div>

      <aside className="tax-calculator__results" aria-label="Tax estimate">
        <div className="result-card">
          <div className="result-card__head">
            <div>
              <p className="eyebrow eyebrow--blue">Your estimate</p>
              <h2>FY 2026-27 (AY 2027-28)</h2>
            </div>
            <span className="result-card__badge">
              <SparklesIcon width={15} height={15} />
              Live
            </span>
          </div>

          {hasIncome ? (
            <div className="recommendation">
              <CheckIcon width={18} height={18} />
              <p>
                {result.savings === 0 ? (
                  <>
                    Both regimes result in the same tax of{' '}
                    <strong>{formatINR(result.oldRegime.totalTax)}</strong>.
                  </>
                ) : (
                  <>
                    The{' '}
                    <strong>
                      {result.recommended === 'new' ? 'new' : 'old'} regime
                    </strong>{' '}
                    saves you <strong>{formatINR(result.savings)}</strong> in
                    tax this year.
                  </>
                )}
              </p>
            </div>
          ) : (
            <div className="recommendation recommendation--muted">
              <CalculatorIcon width={18} height={18} />
              <p>Enter your salary or income to see your tax estimate.</p>
            </div>
          )}

          <div className="regime-cards">
            {(['old', 'new'] as Regime[]).map((regime) => {
              const breakdown =
                regime === 'old' ? result.oldRegime : result.newRegime;
              const isRecommended =
                hasIncome && result.recommended === regime && result.savings > 0;
              return (
                <div
                  key={regime}
                  className={`regime-card${
                    isRecommended ? ' regime-card--winner' : ''
                  }`}
                >
                  <div className="regime-card__top">
                    <h3>{regime === 'old' ? 'Old regime' : 'New regime'}</h3>
                    {isRecommended && (
                      <span className="regime-card__tag">Recommended</span>
                    )}
                  </div>
                  <p className="regime-card__tax">
                    {formatINR(breakdown.totalTax)}
                  </p>
                  <p className="regime-card__caption">Estimated tax payable</p>
                  <dl className="regime-card__stats">
                    <div>
                      <dt>Taxable income</dt>
                      <dd>{formatINR(breakdown.taxableIncome)}</dd>
                    </div>
                    <div>
                      <dt>Effective rate</dt>
                      <dd>{breakdown.effectiveRate.toFixed(1)}%</dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>

          <details className="breakdown" open>
            <summary>Detailed comparison</summary>
            <div className="table-scroll">
              <table className="breakdown-table">
                <thead>
                  <tr>
                    <th scope="col">Particulars</th>
                    <th scope="col">Old regime</th>
                    <th scope="col">New regime</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => {
                    const bold =
                      row.label === 'Taxable income' ||
                      row.label === 'Total tax payable';
                    return (
                      <tr key={row.label} className={bold ? 'is-strong' : ''}>
                        <th scope="row">{row.label}</th>
                        <td>
                          {row.negative && row.getValue(result.oldRegime) > 0
                            ? '− '
                            : ''}
                          {formatINR(row.getValue(result.oldRegime))}
                        </td>
                        <td>
                          {row.negative && row.getValue(result.newRegime) > 0
                            ? '− '
                            : ''}
                          {formatINR(row.getValue(result.newRegime))}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </details>

          <p className="result-card__disclaimer">
            Indicative estimate for resident individuals only. It does not
            include special-rate income such as capital gains, employer NPS
            contributions, professional tax or other cess. Please consult us
            before filing.
          </p>
        </div>
      </aside>
    </div>
  );
}
