import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { animate, stagger } from 'animejs';
import { welcome } from '../content/home';
import { serviceCategories } from '../content/services';
import {
  ArrowRightIcon,
  FilingIcon,
  FinancialIcon,
  RegistrationIcon,
} from '../components/Icons';

const cardIcons = {
  registration: RegistrationIcon,
  filing: FilingIcon,
  financial: FinancialIcon,
} as const;

export function HomePage() {
  const moreRef = useRef<HTMLDetailsElement>(null);

  // On desktop the three paragraphs are all visible and the summary is hidden
  // by CSS. On mobile the first paragraph shows and the native <details>
  // element reveals the rest with "More about the firm".
  useEffect(() => {
    const details = moreRef.current;
    if (!details) return;
    const desktop = window.matchMedia('(min-width: 801px)');
    const sync = () => {
      details.open = desktop.matches;
    };
    sync();
    desktop.addEventListener('change', sync);
    return () => desktop.removeEventListener('change', sync);
  }, []);

  // Approved preview animation: brass rule draws in, cards rise and fade in.
  // Content is visible by default if scripts fail, and reduced motion is
  // respected.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ruleAnimation = animate('.home-rule', {
      scaleX: [0, 1],
      duration: 700,
      ease: 'outExpo',
    });
    const cardAnimation = animate('.home-card', {
      translateY: [18, 0],
      opacity: [0, 1],
      delay: stagger(90),
      duration: 550,
      ease: 'outCubic',
      onComplete: () => {
        document
          .querySelectorAll<HTMLElement>('.home-card')
          .forEach((card) => {
            card.style.transform = '';
            card.style.opacity = '';
          });
      },
    });

    return () => {
      ruleAnimation.revert();
      cardAnimation.revert();
    };
  }, []);

  return (
    <>
      <section className="wrap intro" aria-labelledby="welcome-heading">
        <div>
          <h1 id="welcome-heading">{welcome.title}</h1>
          <div className="rule home-rule" aria-hidden="true" />
        </div>
        <div>
          <p>{welcome.paragraphs[0]}</p>
          {/* Rendered open so all three paragraphs are readable if scripts
              fail; the effect above collapses it to the first paragraph on
              mobile and hides the summary on desktop. */}
          <details id="more" ref={moreRef} open>
            <summary>More about the firm</summary>
            <p>{welcome.paragraphs[1]}</p>
            <p>{welcome.paragraphs[2]}</p>
          </details>
        </div>
      </section>

      <section className="services" id="services" aria-labelledby="services-heading">
        <div className="wrap">
          <h2 id="services-heading">Our services</h2>
          <div className="cards">
            {serviceCategories.map((category) => {
              const CardIcon = cardIcons[category.id];
              return (
                <Link
                  key={category.id}
                  to={category.path}
                  className="card home-card"
                >
                  <CardIcon className="ic" />
                  <h3>{category.title}</h3>
                  <p>{category.cardDescription}</p>
                  <ArrowRightIcon />
                </Link>
              );
            })}
          </div>
          <Link to="/tax" className="tax">
            <span>Income tax calculator</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
