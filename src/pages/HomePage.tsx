import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { animate, createDrawable, stagger } from 'animejs';
import { welcome } from '../content/home';
import { site } from '../content/site';
import { ServiceDirectory } from '../components/ServiceDirectory';

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);

  // One subtle hero moment on first load: ledger rules draw in while the firm
  // name and address settle. Content is visible by default (no JS required)
  // and the whole sequence finishes well under 1.2 seconds.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rules = createDrawable(
      Array.from(hero.querySelectorAll<SVGLineElement>('.hero-ledger__rule')),
    );
    const title = hero.querySelector<HTMLElement>('.hero-title');
    const subtitle = hero.querySelector<HTMLElement>('.hero-subtitle');
    const address = hero.querySelector<HTMLElement>('.hero-address');
    const actions = hero.querySelector<HTMLElement>('.hero-actions');

    const animations = [
      animate(rules, {
        draw: '0 1',
        duration: 520,
        delay: stagger(38),
        ease: 'outQuad',
      }),
    ];
    const settle = (element: HTMLElement | null, delay: number, distance = 10) => {
      if (!element) return;
      animations.push(
        animate(element, {
          opacity: [0, 1],
          translateY: [distance, 0],
          duration: 520,
          delay,
          ease: 'outCubic',
        }),
      );
    };
    settle(subtitle, 60, 8);
    settle(title, 120, 14);
    settle(address, 260, 8);
    settle(actions, 380, 8);

    return () => {
      animations.forEach((animation) => animation.revert());
    };
  }, []);

  const ledgerLines = Array.from({ length: 10 }, (_, index) => 44 + index * 34);

  return (
    <>
      <section className="hero" ref={heroRef} aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero-subtitle">Chartered Accountants</p>
            <h1 id="hero-title" className="hero-title">
              {site.name}
            </h1>
            <a
              className="hero-address"
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.address} — open location in Google Maps`}
            >
              {site.address}
            </a>
            <div className="hero-actions">
              <a href="#service-directory" className="btn btn--primary">
                Explore services
              </a>
              <Link to="/tax" className="btn btn--outline">
                Income Tax Calculator
              </Link>
            </div>
          </div>

          <div className="hero__ledger" aria-hidden="true">
            <svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice">
              <line
                x1="124"
                y1="0"
                x2="124"
                y2="400"
                className="hero-ledger__margin"
              />
              {ledgerLines.map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="520"
                  y2={y}
                  className="hero-ledger__rule"
                />
              ))}
            </svg>
          </div>
        </div>
      </section>

      <section
        className="section directory-section"
        id="service-directory"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <div className="section-heading">
            <h2 id="services-heading">Services</h2>
          </div>
          <ServiceDirectory />
        </div>
      </section>

      <section className="section welcome-section" aria-labelledby="welcome-heading">
        <div className="container welcome-layout">
          <div className="welcome-heading">
            <h2 id="welcome-heading">{welcome.title}</h2>
          </div>
          <div className="welcome-body">
            {welcome.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
