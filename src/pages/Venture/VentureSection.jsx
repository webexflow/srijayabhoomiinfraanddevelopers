import VentureLayout from './VentureLayout';
import BhimaramAmenities from './BhimaramAmenities';
import { Link } from 'react-router-dom';

export default function VentureSection({ venture, index }) {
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
          {venture.logo && (
            <img className="venture-section__logo" src={venture.logo} alt="" decoding="async" />
          )}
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

        {venture.image && (
          <figure>
            <div className={venture.isFlagship ? "venture-panorama venture-panorama--entrance" : "venture-panorama"}>
              <img
                className="site-photo"
                src={venture.image}
                alt={'Illustrative view: ' + venture.imageAlt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="site-photo-note">{venture.imageCaption ?? 'Illustrative image'}</figcaption>
          </figure>
        )}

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

            </div>

            <BhimaramAmenities />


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
                Layout Details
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

        {venture.masterPlan && <VentureLayout venture={venture} />}

        {venture.masterPlan?.locationImage && (
          <figure className="master-plan-card">
            <figcaption className="master-plan-card__title">Location Map from the Brochure</figcaption>
            <img className="brochure-location-image" src={venture.masterPlan.locationImage}
              alt="Brochure map showing Vihanga and the surrounding access roads" loading="lazy" />
          </figure>
        )}
      </div>
    </section>
  );
}
