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
import { CheckIcon } from './Icons';

const indianNumber = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

const formatIndianInput = (value: number) =>
  value === 0 ? '' : indianNumber.format(value);

const parseIndianInput = (raw: string) => {
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return 0;
  const parsed = Number(digits);
  return Number.isFinite(parsed) ? Math.min(parsed, 9_999_999_999) : 0;
};

interface NumberFieldProps {
  id: string;
  label: string;
  hint?: string;
  help?: string;
  value: number;
  onChange: (value: number) => void;
  suffix: string;
}

function NumberField({
  id,
  label,
  hint,
  help,
  value,
  onChange,
  suffix,
}: NumberFieldProps) {
  const helpId = help ? `${id}-help` : undefined;
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        <span>{label}</span>
        {hint && <span className="field__hint">{hint}</span>}
      </label>
      <div className="field__control">
        <span className="field__prefix" aria-hidden="true">
          ₹
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={formatIndianInput(value)}
          placeholder="0"
          aria-describedby={helpId}
          onChange={(event) => onChange(parseIndianInput(event.target.value))}
        />
        <span className="field__suffix">{suffix}</span>
      </div>
      {help && (
        <p id={helpId} className="field-help">
          {help}
        </p>
      )}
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
        <div className="calc-card">
          <fieldset className="calc-group">
            <legend>Income</legend>

            <div className="field">
              <label htmlFor="age-group" className="field__label">
                Age group
              </label>
              <select
                id="age-group"
                value={inputs.ageGroup}
                aria-describedby="age-group-help"
                onChange={(event) => update('ageGroup', event.target.value as AgeGroup)}
              >
                <option value="below60">Below 60 years</option>
                <option value="60to80">60 to 80 years (Senior citizen)</option>
                <option value="above80">Above 80 years (Super senior)</option>
              </select>
              <p id="age-group-help" className="field-help">
                Basic exemption and senior citizen limits depend on your age group.
              </p>
            </div>

            <div className="field-grid">
              <NumberField
                id="basic-salary"
                label="Basic salary"
                help="Monthly basic salary from your salary slip."
                value={inputs.basicSalaryMonthly}
                onChange={(value) => update('basicSalaryMonthly', value)}
                suffix="/ month"
              />
              <NumberField
                id="hra"
                label="HRA received"
                help="House rent allowance received from your employer each month."
                value={inputs.hraMonthly}
                onChange={(value) => update('hraMonthly', value)}
                suffix="/ month"
              />
              <NumberField
                id="special-allowance"
                label="Special allowance"
                help="Other monthly allowance paid with your salary."
                value={inputs.specialAllowanceMonthly}
                onChange={(value) => update('specialAllowanceMonthly', value)}
                suffix="/ month"
              />
              <NumberField
                id="lta"
                label="LTA"
                help="Leave travel allowance received for the year."
                value={inputs.ltaAnnual}
                onChange={(value) => update('ltaAnnual', value)}
                suffix="/ year"
              />
              <NumberField
                id="other-income"
                label="Other income"
                help="Income other than salary, such as interest."
                value={inputs.otherIncomeAnnual}
                onChange={(value) => update('otherIncomeAnnual', value)}
                suffix="/ year"
              />
            </div>
          </fieldset>

          <fieldset className="calc-group">
            <legend>Deductions</legend>

            <div className="field">
              <label htmlFor="hra-city" className="field__label">
                <span>City for HRA exemption</span>
                <span className="field__hint">Old regime only</span>
              </label>
              <select
                id="hra-city"
                value={inputs.hraCity}
                aria-describedby="hra-city-help"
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
              <p id="hra-city-help" className="field-help">
                Rule 279, Income-tax Rules, 2026: the 50% limit applies to
                Mumbai, Kolkata, Delhi, Chennai, Hyderabad, Pune, Ahmedabad and
                Bengaluru. Other cities: 40%.
              </p>
            </div>

            <div className="field-grid">
              <NumberField
                id="rent"
                label="Rent paid"
                hint="Old regime only"
                help="Monthly rent you pay for your home."
                value={inputs.rentMonthly}
                onChange={(value) => update('rentMonthly', value)}
                suffix="/ month"
              />
              <NumberField
                id="section-123"
                label="Section 123 (80C)"
                hint={`Max ${formatINR(taxRules.oldRegime.section123Limit)}`}
                help="Investments such as PPF, ELSS, life insurance and tuition fees."
                value={inputs.section123}
                onChange={(value) => update('section123', value)}
                suffix="/ year"
              />
              <NumberField
                id="section-126"
                label="Section 126 (80D)"
                hint={`Max ${formatINR(section126Limit(inputs.ageGroup))}`}
                help="Health insurance premiums and medical expenses."
                value={inputs.section126}
                onChange={(value) => update('section126', value)}
                suffix="/ year"
              />
              <NumberField
                id="section-153"
                label="Section 153 (80TTA/80TTB)"
                hint={`Max ${formatINR(section153Limit(inputs.ageGroup))}`}
                help="Interest on savings accounts (or deposits for senior citizens)."
                value={inputs.section153}
                onChange={(value) => update('section153', value)}
                suffix="/ year"
              />
              <NumberField
                id="other-deductions"
                label="Other deductions"
                help="Other eligible deductions not listed above."
                value={inputs.otherDeductions}
                onChange={(value) => update('otherDeductions', value)}
                suffix="/ year"
              />
            </div>
            <p className="field-note">
              Section 126 (80D) limit is ₹25,000, or ₹50,000 for senior
              citizens. Section 153 (80TTA/80TTB) allows up to ₹10,000 on
              savings account interest, or ₹50,000 on deposits for senior
              citizens. HRA exemption and these deductions are not available
              under the new regime.
            </p>
          </fieldset>

          <div className="calc-actions">
            <button
              type="button"
              className="text-action"
              onClick={() => setInputs(emptyInputs)}
            >
              Reset values
            </button>
            <p className="field-help">Results update automatically as you type.</p>
          </div>
        </div>
      </div>

      <aside className="tax-calculator__results" aria-labelledby="result-heading">
        <div className="result-card">
          <p className="result-kicker">{taxYearLabel}</p>
          <h2 id="result-heading">Result</h2>

          {hasIncome ? (
            <div className="recommendation" role="status" aria-live="polite">
              <CheckIcon />
              {result.savings === 0 ? (
                <p>
                  Both regimes give the same tax of{' '}
                  <strong>{formatINR(result.oldRegime.totalTax)}</strong>.
                </p>
              ) : (
                <p>
                  <strong>
                    {result.recommended === 'new' ? 'New' : 'Old'} regime is
                    lower by {formatINR(result.savings)}
                  </strong>{' '}
                  in tax.
                </p>
              )}
            </div>
          ) : (
            <div className="recommendation recommendation--muted" role="status">
              <p>Enter your income to see which regime is lower.</p>
            </div>
          )}

          <div className="regime-cards">
            {(['old', 'new'] as Regime[]).map((regime) => {
              const breakdown =
                regime === 'old' ? result.oldRegime : result.newRegime;
              const isLower =
                hasIncome && result.recommended === regime && result.savings > 0;
              return (
                <div
                  key={regime}
                  className={`regime-card${isLower ? ' regime-card--winner' : ''}`}
                >
                  <div className="regime-card__top">
                    <h3>{regime === 'old' ? 'Old regime' : 'New regime'}</h3>
                    {isLower && <span className="regime-card__tag">Lower</span>}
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
