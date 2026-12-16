import { Link } from 'react-router-dom';
import arrowGold from '../../../assets/brand/arrow-gold.svg';
import { ventures } from '../../Venture/ventures';

const showcaseVentures = [...ventures.filter((venture) => venture.isFlagship),
  ...ventures.filter((venture) => !venture.isFlagship)];

export default function VenturesShowcaseSection() {
  return (
    <section
      className="home-ventures"
      aria-labelledby="home-ventures-heading"
    >
      <div className="container">
        <div className="home-ventures__header">
          <div>
            <p className="eyebrow">THREE DISTINCT VENTURES</p>
            <h2 id="home-ventures-heading" className="heading-display home-ventures__title">
              Find Your Ideal{' '}
              <em className="heading-italic-gold">Plotted Address</em>
            </h2>
          </div>

          <Link to="/venture" className="inline-arrow-link">
            <span>VIEW ALL VENTURES</span>
            <img src={arrowGold} alt="" width={18} height={26} />
          </Link>
        </div>

        <p className="site-photo-note">Venture imagery and layout documents</p>
        <div className="home-ventures__grid">
          {showcaseVentures.map((venture) => (
            <article
              key={venture.slug}
              className={'venture-card' + (venture.isFlagship ? ' venture-card--featured' : '')}
            >
              <div className="venture-card__media">
                <img
                  className={venture.image ? 'site-photo' : 'site-photo venture-card__plan'}
                  src={venture.image ?? venture.masterPlan.image}
                  alt={venture.image ? 'Illustrative view: ' + venture.imageAlt : venture.masterPlan.title}
                  loading="lazy"
                  decoding="async"
                />
                <div className="venture-card__overlay" aria-hidden="true" />
                <p className="eyebrow venture-card__badge">{venture.cardBadge}</p>
              </div>

              <div className="venture-card__body">
                <div>
                  <h3 className="venture-card__title">{venture.cardTitle}</h3>
                  <p className="venture-card__desc">{venture.cardDescription}</p>
                </div>

                <Link
                  to={`/venture#${venture.slug}`}
                  className="inline-arrow-link"
                >
                  <span>VIEW VENTURE</span>
                  <img src={arrowGold} alt="" width={18} height={26} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
