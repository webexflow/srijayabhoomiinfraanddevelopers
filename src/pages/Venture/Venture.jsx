import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ventures } from './ventures';
import VentureSection from './VentureSection';
import './venture.css';

const defaultVentureIndex = ventures.findIndex(({ slug }) => slug === 'bhimaram');

export default function Venture() {
  const { hash, state } = useLocation();
  const linkedIndex = ventures.findIndex(({ slug }) => hash === '#' + slug);
  const activeIndex = linkedIndex === -1 ? defaultVentureIndex : linkedIndex;
  const activeVenture = ventures[activeIndex];
  const selectedOnPage = state?.selectedOnPage;

  useEffect(() => {
    if (linkedIndex === -1 || selectedOnPage) return;

    document.getElementById(activeVenture.slug)?.scrollIntoView({ block: 'start' });
  }, [activeVenture.slug, linkedIndex, selectedOnPage]);

  return (
    <>
      <section className="ventures-hero" aria-labelledby="ventures-page-heading">
        <div className="container">
          <div className="ventures-hero__intro">
            <p className="eyebrow">MANCHERIAL AREA</p>
            <h1 id="ventures-page-heading" className="heading-display ventures-hero__title">
              Our Ventures
            </h1>
            <p className="ventures-hero__lead">
              Three plotted land developments across Luxettipet, Mandamarri, and
              Bhimaram. Select a venture to see its site details and layout plans.
            </p>
          </div>

          <nav className="ventures-index" aria-label="Select a venture">
            {ventures.map((venture) => {
              const isSelected = venture.slug === activeVenture.slug;
              return (
                <Link
                  key={venture.slug}
                  to={'/venture#' + venture.slug}
                  state={{ selectedOnPage: true }}
                  replace={hash === '#' + venture.slug}
                  aria-current={isSelected ? 'true' : undefined}
                  className={'ventures-index__tab' + (
                    isSelected ? ' ventures-index__tab--active' : ''
                  )}
                >
                  {venture.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <VentureSection
        key={activeVenture.slug}
        venture={activeVenture}
        index={activeIndex}
      />
    </>
  );
}
