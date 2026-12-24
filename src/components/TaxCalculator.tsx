import { useMemo, useState } from 'react';
import {
  calculateTax,
  emptyInputs,
  formatINR,
  type RegimeBreakdown,
  type TaxInputs,
} from '../lib/tax';
import {
  hraCities,
  section126Limit,
  section153Limit,
  taxRules,
  taxYearLabel,
  type AgeGroup,
  type HraCityId,
  type Regime,
} from '../content/taxRules';
import { CalculatorIcon, CheckIcon } from './Icons';

interface NumberFieldProps {
  id: string;
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  suffix: string;
}

function NumberField({ id, label, hint, value, onChange, suffix }: NumberFieldProps) {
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
          placeholder="0"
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

const rebateLabel = `Rebate under Section ${taxRules.newRegime.rebate.section} (${taxRules.newRegime.rebate.oldSection})`;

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
  { label: rebateLabel, getValue: (b) => b.rebate, negative: true },
  { label: 'Surcharge', getValue: (b) => b.surcharge },
  { label: 'Health & education cess (4%)', getValue: (b) => b.cess },
  { label: 'Total tax payable', getValue: (b) => b.totalTax },
];

export function TaxCalculator() {
  const [inputs, setInputs] = useState<TaxInputs>(emptyInputs);
  const result = useMemo(() => calculateTax(inputs), [inputs]);

  const update = <K extends keyof TaxInputs>(key: K, value: TaxInputs[K]) =>
    setInputs((prev) => ({ ...prev, [key]: value }));

  const hasIncome = result.oldRegime.grossIncome > 0;

  const fiftyPercentCities = hraCities.filter((city) => city.rate === 0.5);
  const otherCities = hraCities.filter((city) => city.rate !== 0.5);

  return (
    <div className="tax-calculator">
      <div className="tax-calculator__form">
        <div className="card">
          <div className="card__head">
            <span className="card__icon">
              <CalculatorIcon width={20} height={20} />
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
                  onChange={(event) => update('ageGroup', event.target.value as AgeGroup)}
                >
                  <option value="below60">Below 60 years</option>
                  <option value="60to80">60 to 80 years (Senior citizen)</option>
                  <option value="above80">Above 80 years (Super senior)</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="hra-city" className="field__label">
                  City for HRA exemption
                  <span className="field__hint">Old regime only</span>
                </label>
                <select
                  id="hra-city"
                  value={inputs.hraCity}
                  onChange={(event) => update('hraCity', event.target.value as HraCityId)}
                >
                  <optgroup label="50% of salary (Rule 279)">
                    {fiftyPercentCities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.label}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="40% of salary">
                    {otherCities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.label}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <p className="field__note">
                  Rule 279, Income-tax Rules, 2026: the 50% limit applies to
                  Mumbai, Kolkata, Delhi, Chennai, Hyderabad, Pune, Ahmedabad
                  and Bengaluru. Other cities: 40%.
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
                id="section-123"
                label="Section 123 (80C)"
                hint={`Max ${formatINR(taxRules.oldRegime.section123Limit)}`}
                value={inputs.section123}
                onChange={(value) => update('section123', value)}
                suffix="/ year"
              />
              <NumberField
                id="section-126"
                label="Section 126 (80D)"
                hint={`Max ${formatINR(section126Limit(inputs.ageGroup))}`}
                value={inputs.section126}
                onChange={(value) => update('section126', value)}
                suffix="/ year"
              />
              <NumberField
                id="section-153"
                label="Section 153 (80TTA/80TTB)"
                hint={`Max ${formatINR(section153Limit(inputs.ageGroup))}`}
                value={inputs.section153}
                onChange={(value) => update('section153', value)}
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
              Section 126 (80D) limit is ₹25,000, or ₹50,000 for senior
              citizens. Section 153 (80TTA/80TTB) allows up to ₹10,000 on
              savings account interest, or ₹50,000 on deposits for senior
              citizens. HRA exemption and these deductions are not available
              under the new regime.
            </p>
          </fieldset>

          <div className="tax-calculator__form-actions">
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => setInputs(emptyInputs)}
            >
              Reset values
            </button>
            <p className="field__note">Results update automatically as you type.</p>
          </div>
        </div>
      </div>

      <aside className="tax-calculator__results" aria-label="Tax estimate">
        <div className="result-card">
          <div className="result-card__head">
            <div>
              <p className="result-card__kicker">Old vs new regime</p>
              <h2>{taxYearLabel}</h2>
            </div>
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
                    tax.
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
                  className={`regime-card${isRecommended ? ' regime-card--winner' : ''}`}
                >
                  <div className="regime-card__top">
                    <h3>{regime === 'old' ? 'Old regime' : 'New regime'}</h3>
                    {isRecommended && (
                      <span className="regime-card__tag">Recommended</span>
                    )}
                  </div>
                  <p className="regime-card__tax">{formatINR(breakdown.totalTax)}</p>
                  <p className="regime-card__caption">Tax payable</p>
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
                          {row.negative && row.getValue(result.oldRegime) > 0 ? '− ' : ''}
                          {formatINR(row.getValue(result.oldRegime))}
                        </td>
                        <td>
                          {row.negative && row.getValue(result.newRegime) > 0 ? '− ' : ''}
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
            contributions, professional tax or other cess.
          </p>
        </div>
      </aside>
    </div>
  );
}
