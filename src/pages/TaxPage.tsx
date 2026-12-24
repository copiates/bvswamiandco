import { Link } from 'react-router-dom';
import { CalculatorIcon } from '../components/Icons';
import { TaxCalculator } from '../components/TaxCalculator';
import { PageHero } from '../components/PageHero';
import { taxRules, taxYearLabel } from '../content/taxRules';
import { formatINR } from '../lib/tax';

const slabs = taxRules.newRegime.slabs;

const slabRange = (index: number) => {
  const lower = index === 0 ? 0 : slabs[index - 1].upTo + 1;
  const upper = slabs[index].upTo;
  if (!Number.isFinite(upper)) return `Above ${formatINR(lower - 1)}`;
  if (lower === 0) return `Up to ${formatINR(upper)}`;
  return `${formatINR(lower)} – ${formatINR(upper)}`;
};

export function TaxPage() {
  return (
    <>
      <PageHero
        title={`Income Tax Calculator — ${taxYearLabel}`}
        description={`Enter your salary and deductions to compare tax under the old and new regimes for ${taxYearLabel}.`}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Tax Calculator' }]}
      />

      <section className="section section--tighter">
        <div className="container">
          <TaxCalculator />

          <div className="tax-notes">
            <div className="tax-notes__card">
              <h2>
                <CalculatorIcon width={20} height={20} />
                New regime slabs — {taxYearLabel}
              </h2>
              <div className="table-scroll">
                <table className="slab-table">
                  <thead>
                    <tr>
                      <th scope="col">Taxable income slab</th>
                      <th scope="col">Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slabs.map((slab, index) => (
                      <tr key={slab.upTo}>
                        <td>{slabRange(index)}</td>
                        <td>{slab.rate === 0 ? 'Nil' : `${Math.round(slab.rate * 100)}%`}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Salaried individuals get a standard deduction of ₹75,000 under
                the new regime. Resident individuals with taxable income up to
                ₹12,00,000 can claim a rebate of up to ₹60,000 under Section{' '}
                {taxRules.newRegime.rebate.section} (old{' '}
                {taxRules.newRegime.rebate.oldSection}), with marginal relief
                just above ₹12,00,000.
              </p>
            </div>

            <div className="tax-notes__card">
              <h2>Notes on the calculation</h2>
              <ul className="doc-list doc-list--compact tax-notes__list">
                <li>
                  The new regime is the default; the old regime applies only if
                  you opt for it and claim eligible deductions.
                </li>
                <li>
                  Section 123 (80C): up to ₹1,50,000. Section 126 (80D): up to
                  ₹25,000, or ₹50,000 for senior citizens. Section 153
                  (80TTA/80TTB): up to ₹10,000 on savings account interest, or
                  ₹50,000 on deposits for senior citizens.
                </li>
                <li>
                  House rent allowance exemption (Rule 279, Income-tax Rules,
                  2026): 50% of salary for Mumbai, Kolkata, Delhi, Chennai,
                  Hyderabad, Pune, Ahmedabad and Bengaluru; 40% for other
                  cities. The old-regime standard deduction is ₹50,000.
                </li>
                <li>
                  A 4% health and education cess applies on tax plus surcharge
                  under both regimes. Surcharge applies above ₹50 lakh; the
                  new regime caps surcharge at 25%.
                </li>
                <li>
                  This calculator provides an indicative estimate for resident
                  individuals and excludes special-rate income such as capital
                  gains.
                </li>
              </ul>
              <p className="tax-notes__link">
                <Link to="/services/filing">View Filing Services</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
