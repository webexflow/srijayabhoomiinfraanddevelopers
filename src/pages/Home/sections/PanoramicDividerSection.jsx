import { Link } from 'react-router-dom';

export default function PanoramicDividerSection() {
  return (
    <section
      className="home-panoramic"
      aria-labelledby="home-panoramic-heading"
    >
      <div className="container container--narrow home-panoramic__inner">
        <p className="eyebrow">ON-GROUND TRANSPARENCY</p>
        <h2 id="home-panoramic-heading" className="heading-display home-panoramic__title">
          Every Boundary,{' '}
          <em className="heading-italic-gold">Walked &amp; Verified in Person</em>
        </h2>
        <Link to="/contact" className="btn btn--primary">
          SCHEDULE SITE VISIT
        </Link>
        <small className="site-photo-note">Illustration from the Vihanga brochure</small>
      </div>
    </section>
  );
}
