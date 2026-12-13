import { Link } from 'react-router-dom';
import arrowDark from '../../../assets/brand/arrow-dark.svg';
import { siteConfig } from '../../../config/site';

const heroBadges = [
  '24 Acres · Bhimaram',
  '250 Sq Yd Plots',
  '3 Active Corridors',
  'Direct Site Visits',
];

export default function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="home-hero-heading">
      <div className="hero-section__inner">
        <div className="hero-section__content">
          <div className="hero-section__eyebrow-row">
            <span className="hero-section__divider" aria-hidden="true" />
            <p className="eyebrow">MANCHERIAL AREA · PLOTTED DEVELOPMENTS</p>
          </div>

          <h1 id="home-hero-heading" className="hero-section__title">
            Where Land
            <br />
            <em className="heading-italic-gold">Legacy</em>
            <br />
            Begins
          </h1>

          <p className="hero-section__lead">
            Residential open plots across Luxettipet, Mandamarri, and our 24-acre
            development in Bhimaram — surveyed for clear boundaries and direct
            on-site inspection.
          </p>

          <ul className="hero-section__badges" aria-label="Key project highlights">
            {heroBadges.map((badge) => (
              <li key={badge} className="hero-badge">
                {badge}
              </li>
            ))}
          </ul>

          <div className="hero-section__actions">
            <Link to="/venture" className="btn btn--primary">
              <span>EXPLORE OUR VENTURES</span>
              <img src={arrowDark} alt="" width={18} height={26} />
            </Link>
            <Link to="/contact" className="btn btn--outline-gold">
              BOOK A SITE VISIT
            </Link>
          </div>

          <div className="hero-section__developed">
            <span className="hero-section__developed-label">DEVELOPED BY</span>
            <span className="hero-section__developed-name">
              {siteConfig.brand.fullName}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
