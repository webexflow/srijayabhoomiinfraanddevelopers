import { useEffect, useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ventures } from './ventures';
import VentureSection from './VentureSection';
import './venture.css';

const defaultVentureIndex = ventures.findIndex(({ slug }) => slug === 'bhimaram');

export default function Venture() {
  const { hash, state } = useLocation();
  const navigate = useNavigate();
  const selectorRef = useRef(null);
  const linkedIndex = ventures.findIndex(({ slug }) => hash === '#' + slug);
  const activeIndex = linkedIndex === -1 ? defaultVentureIndex : linkedIndex;
  const activeVenture = ventures[activeIndex];
  const selectedOnPage = state?.selectedOnPage;

  useLayoutEffect(() => {
    const selector = selectorRef.current;
    const selectedTab = selector.querySelector('[aria-current="true"]');
    if (!selectedTab) return;

    function positionIndicator() {
      selector.style.setProperty('--indicator-x', selectedTab.offsetLeft + 'px');
      selector.style.setProperty('--indicator-y', (selectedTab.offsetTop + selectedTab.offsetHeight - 4) + 'px');
      selector.style.setProperty('--indicator-width', selectedTab.offsetWidth + 'px');
    }

    positionIndicator();
    const observer = new ResizeObserver(positionIndicator);
    observer.observe(selector);
    selector.querySelectorAll('.ventures-index__tab').forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [activeIndex]);

  function switchVenture(event, slug) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      || slug === activeVenture.slug || !document.startViewTransition
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    event.preventDefault();
    document.startViewTransition(() => {
      flushSync(() => navigate('/venture#' + slug, { state: { selectedOnPage: true } }));
    });
  }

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
              Three plotted land developments across Suvignya Enclave, Maruthi Township, and
              Vihanga (Bhimaram). Select a venture to see its site details and layout plans.
            </p>
          </div>

          <nav ref={selectorRef} className="ventures-index" aria-label="Select a venture">
            <span className="ventures-index__indicator" aria-hidden="true" />
            {ventures.map((venture) => {
              const isSelected = venture.slug === activeVenture.slug;
              return (
                <Link
                  key={venture.slug}
                  to={'/venture#' + venture.slug}
                  onClick={(event) => switchVenture(event, venture.slug)}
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
