import { Link } from 'react-router-dom';
import { ArrowRightIcon, CalculatorIcon, PhoneIcon } from '../components/Icons';
import { TaxCalculator } from '../components/TaxCalculator';
import { ContactCta, PageHero } from '../components/PageHero';
import { site } from '../content/site';

const newSlabs = [
  ['Up to ₹4,00,000', 'Nil'],
  ['₹4,00,001 – ₹8,00,000', '5%'],
  ['₹8,00,001 – ₹12,00,000', '10%'],
  ['₹12,00,001 – ₹16,00,000', '15%'],
  ['₹16,00,001 – ₹20,00,000', '20%'],
  ['₹20,00,001 – ₹24,00,000', '25%'],
  ['Above ₹24,00,000', '30%'],
] as const;

export function TaxPage() {
  return (
    <>
      <PageHero
        eyebrow="Free tool"
        title="Income Tax Calculator FY 2026-27"
        description="Compare your tax liability under the old and new regimes for FY 2026-27 (AY 2027-28). Enter your salary and deductions to see which regime saves you more."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Tax Calculator' }]}
      />

      <section className="section section--tighter">
        <div className="container">
          <TaxCalculator />

          <div className="tax-notes">
            <div className="tax-notes__card">
              <h2>
                <CalculatorIcon width={20} height={20} />
                New regime slabs — FY 2026-27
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
                    {newSlabs.map(([slab, rate]) => (
                      <tr key={slab}>
                        <td>{slab}</td>
                        <td>{rate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Salaried individuals get a standard deduction of ₹75,000 under
                the new regime. Resident individuals with taxable income up to
                ₹12,00,000 can claim a rebate of up to ₹60,000 under Section
                87A.
              </p>
            </div>

            <div className="tax-notes__card">
              <h2>Key points to remember</h2>
              <ul className="doc-list doc-list--compact">
                <li>
                  The new regime is the default; the old regime applies only if
                  you opt for it and claim eligible deductions.
                </li>
                <li>
                  Under the old regime, HRA exemption, Section 80C (up to
                  ₹1,50,000), 80D (up to ₹25,000) and 80TTA (up to ₹10,000) can
                  reduce your taxable income. The standard deduction is
                  ₹50,000.
                </li>
                <li>
                  A 4% health and education cess applies on tax plus surcharge
                  under both regimes.
                </li>
                <li>
                  Surcharge applies at higher income levels (above ₹50 lakh).
                  The new regime caps surcharge at 25%.
                </li>
                <li>
                  This calculator provides an indicative estimate for resident
                  individuals and excludes special-rate income such as capital
                  gains.
                </li>
              </ul>
              <div className="tax-notes__help">
                <p>
                  Want help choosing the right regime or filing your return?
                </p>
                <div className="tax-notes__actions">
                  <Link to="/services/filing" className="btn btn--primary btn--sm">
                    Filing services
                    <ArrowRightIcon width={15} height={15} />
                  </Link>
                  <a href={site.phoneHref} className="btn btn--outline btn--sm">
                    <PhoneIcon width={15} height={15} />
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        title="Have questions about your tax computation?"
        text="Our team can review your income, deductions and exemptions and help you file accurately and on time."
        message="Hello B.V. Swami & Co., I have a question about my income tax calculation and filing."
      />
    </>
  );
}
