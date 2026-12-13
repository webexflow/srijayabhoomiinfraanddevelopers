import { Link } from 'react-router-dom';
import teamImage from '../../assets/images/placeholders/team.jpg';
import './about.css';

const buyerSteps = [
  {
    title: 'Explore a Venture',
    description:
      'Compare Luxettipet, Mandamarri, and Bhimaram to understand location access and plot options.',
  },
  {
    title: 'Review the Layout',
    description:
      'Inspect the supplied layout plan, road widths, and zoning across open plots and planned amenities.',
  },
  {
    title: 'Arrange a Site Visit',
    description:
      'Walk the ground with our sales team to verify plot boundaries and surrounding infrastructure.',
  },
];

export default function About() {
  return (
    <>
      <section className="about-hero" aria-labelledby="about-hero-heading">
        <div className="container">
          <div className="about-hero__intro">
            <p className="eyebrow">ABOUT SRI JAYABHOOMI INFRA DEVELOPERS</p>
            <h1 id="about-hero-heading" className="heading-display about-hero__title">
              Land development built around site clarity across Mancherial.
            </h1>
            <p className="about-hero__lead">
              Developing residential open plots in Luxettipet, Mandamarri, and a
              24-acre plotted community in Bhimaram.
            </p>
          </div>

          <figure>
            <div className="about-hero__media">
              <img
                className="site-photo"
                src={teamImage}
                alt={'Illustration of civil engineers reviewing a site plan'}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="site-photo-note">Illustrative image</figcaption>
          </figure>
        </div>
      </section>

      <section className="about-story" aria-labelledby="about-story-heading">
        <div className="container">
          <div className="about-story__grid">
            <div className="about-story__heading-col">
              <h2 id="about-story-heading" className="about-story__heading">
                Mancherial Area Focus
              </h2>
            </div>

            <div className="about-story__body-col">
              <p className="about-story__p">
                Sri Jayabhoomi Infra Developers focuses on plotted residential
                layouts across Luxettipet, Mandamarri, and Bhimaram. Every site
                is prepared so prospective buyers can walk the ground, review
                road access, and inspect the layout plan before committing.
              </p>
              <p className="about-story__p">
                In Bhimaram, our 24-acre development allocates 16 acres for open
                plots alongside 4 acres for a planned resort and 4 acres for
                planned cottages on 250 sq yd plots.
              </p>
              <p className="about-story__placeholder">
                [Client-approved company background and leadership story to be
                provided.]
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-process" aria-labelledby="about-process-heading">
        <div className="container">
          <h2 id="about-process-heading" className="about-process__heading">
            How We Help Buyers
          </h2>

          <div className="about-process__grid">
            {buyerSteps.map((step) => (
              <article key={step.title} className="about-process__card">
                <h3 className="about-process__title">{step.title}</h3>
                <p className="about-process__desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta" aria-labelledby="about-cta-heading">
        <div className="container">
          <div className="about-cta__inner">
            <div>
              <h2 id="about-cta-heading" className="about-cta__title">
                Ready to Inspect a Site?
              </h2>
              <p className="about-cta__desc">
                Review our three Mancherial-area ventures or speak with our team
                directly.
              </p>
            </div>

            <div className="about-cta__actions">
              <Link to="/venture" className="btn btn--primary">
                Explore Our Ventures
              </Link>
              <Link to="/contact" className="btn btn--outline-navy">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
