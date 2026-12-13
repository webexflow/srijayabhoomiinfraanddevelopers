import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import enlargeIcon from '../../assets/brand/enlarge.svg';

export default function VentureSection({ venture, index }) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') setModalOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const isAlt = index % 2 === 1;
  const headingId = `${venture.slug}-heading`;

  return (
    <section
      id={venture.slug}
      className={`venture-section${isAlt ? ' venture-section--alt' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="container venture-section__stack">
        <div className="venture-section__header">
          <div className="venture-section__header-copy">
            <p className="eyebrow">{venture.eyebrow}</p>
            <h2 id={headingId} className="heading-display venture-section__title">
              {venture.name}
            </h2>
            <p className="venture-section__desc">{venture.heroDescription}</p>
          </div>

          <Link
            to={`/contact?venture=${venture.slug}`}
            className="btn btn--primary"
          >
            Enquire About {venture.name}
          </Link>
        </div>

        <figure>
          <div className="venture-panorama">
            <img
              className="site-photo"
              src={venture.image}
              alt={'Illustrative view: ' + venture.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="site-photo-note">Illustrative image</figcaption>
        </figure>

        {venture.isFlagship ? (
          <>
            <div className="bhimaram-breakdown">
              <div className="bhimaram-stats">
                {venture.acreageBreakdown.map((stat) => (
                  <article key={stat.label} className="bhimaram-stat-card">
                    <h3 className="bhimaram-stat-card__value">{stat.value}</h3>
                    <p className="bhimaram-stat-card__label">{stat.label}</p>
                  </article>
                ))}
              </div>

              <div className="bhimaram-amenities">
                <h3 className="bhimaram-amenities__title">
                  Planned Resort Amenities
                </h3>
                <ul className="bhimaram-amenities__grid">
                  {venture.resortAmenities.map((amenity) => (
                    <li key={amenity} className="bhimaram-amenity">
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="site-views">
              <h3 className="site-views__title">Site &amp; Infrastructure Views</h3>
              <div className="site-views__grid">
                <figure className="site-views__primary">
                  <div className="site-views__primary-frame">
                    <img
                      className="site-photo"
                      src={venture.siteViews[0].image}
                      alt={'Illustrative view: ' + venture.siteViews[0].alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="site-views__caption">
                    {venture.siteViews[0].caption}
                  </figcaption>
                </figure>

                <div className="site-views__secondary-col">
                  {venture.siteViews.slice(1).map((view) => (
                    <figure key={view.id} className="site-views__figure">
                      <div className="site-views__secondary-frame">
                        <img
                          className="site-photo"
                          src={view.image}
                          alt={'Illustrative view: ' + view.alt}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <figcaption className="site-views__caption">
                        {view.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>

            <div className="master-plan-card">
              <div className="master-plan-card__header">
                <div>
                  <h3 className="master-plan-card__title">
                    {venture.masterPlan.title}
                  </h3>
                  <p className="master-plan-card__subtitle">
                    {venture.masterPlan.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  className="master-plan-enlarge-btn"
                  onClick={() => setModalOpen(true)}
                >
                  <img src={enlargeIcon} alt="" width={18} height={18} />
                  <span>Enlarge Layout</span>
                </button>
              </div>

              <div className="master-plan-canvas">
                <span
                  className="material-icon master-plan-canvas__icon"
                  aria-hidden="true"
                >
                  architecture
                </span>
                <p className="master-plan-canvas__title">
                  {venture.masterPlan.placeholderTitle}
                </p>
                <p className="master-plan-canvas__desc">
                  {venture.masterPlan.placeholderDescription}
                </p>
              </div>

              <div className="master-plan-card__footer">
                <p className="master-plan-card__note">
                  <span className="material-icon" aria-hidden="true">
                    location_on
                  </span>
                  <span>{venture.masterPlan.footerNote}</span>
                </p>

                <Link
                  to={`/contact?venture=${venture.slug}`}
                  className="btn btn--primary"
                >
                  Book a Site Visit
                </Link>
              </div>
            </div>

            {modalOpen && (
              <div
                className="layout-modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-labelledby="bhimaram-modal-title"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setModalOpen(false);
                }}
              >
                <div className="layout-modal">
                  <div className="layout-modal__header">
                    <div>
                      <h3 id="bhimaram-modal-title" className="master-plan-card__title">
                        Bhimaram Master Plan
                      </h3>
                      <p className="site-views__caption">24 acres</p>
                    </div>
                    <button
                      type="button"
                      className="layout-modal__close"
                      aria-label="Close enlarged layout"
                      onClick={() => setModalOpen(false)}
                    >
                      <span className="material-icon" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>

                  <div className="layout-modal__canvas">
                    <span
                      className="material-icon master-plan-canvas__icon"
                      aria-hidden="true"
                    >
                      architecture
                    </span>
                    <p className="layout-modal__canvas-title">
                      Approved layout plan to be provided
                    </p>
                    <p className="layout-modal__canvas-desc">
                      Boundaries, road labels, legend, and plot numbers will appear
                      here for inspection.
                    </p>
                  </div>

                  <div className="layout-modal__allocation">
                    <p className="layout-modal__allocation-title">Site Allocation</p>
                    <p className="layout-modal__allocation-text">
                      {venture.masterPlan.siteAllocation}
                    </p>
                  </div>

                  <Link
                    to={`/contact?venture=${venture.slug}`}
                    className="btn btn--primary"
                    style={{ width: '100%' }}
                  >
                    Book a Site Visit
                  </Link>
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="venture-highlights-grid">
              {venture.highlights.map((item) => (
                <article key={item.label} className="venture-highlight-card">
                  <p className="venture-highlight-card__label">{item.label}</p>
                  <p className="venture-highlight-card__value">{item.value}</p>
                </article>
              ))}
            </div>

            <div className="venture-features-box">
              <h3 className="venture-features-box__title">
                Site &amp; Infrastructure Highlights
              </h3>
              <ul className="venture-features-list">
                {venture.features.map((feat) => (
                  <li key={feat} className="venture-features-list__item">
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
