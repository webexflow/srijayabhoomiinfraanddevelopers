import { Link } from 'react-router-dom';
import sitePlanningImage from '../../assets/images/placeholders/site-planning-landscape.jpg';
import officeSign from '../../assets/images/office/reception-sign.jpg';
import officeInterior from '../../assets/images/office/sales-office-interior.jpg';
import { siteConfig } from '../../config/site';
import './about.css';

const buyerSteps = [
  {
    title: 'Explore a Venture',
    description:
      'Compare Suvignya Enclave, Maruthi Township, and Vihanga (Bhimaram) to understand location access and plot options.',
  },
  {
    title: 'Review the Layout',
    description:
      'Inspect the supplied layout plan, road widths, and zoning across open plots and planned amenities.',
  },
  {
    title: 'Arrange a Site Visit',
    description:
      'Contact our sales team to ask about visiting a venture.',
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
              Developing residential open plots in Suvignya Enclave, Maruthi Township, and a
              24-acre Vihanga (Bhimaram) plotted community.
            </p>
          </div>

          <figure>
            <div className="about-hero__media">
              <img
                className="site-photo"
                src={sitePlanningImage}
                alt="Illustrative landscape of plotted land with a survey tripod and rocky hills"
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
                layouts across Suvignya Enclave, Maruthi Township, and Vihanga (Bhimaram). The venture pages show the available layout plans and project details.
              </p>
              <p className="about-story__p">
                Our 24-acre Vihanga (Bhimaram) development allocates 16 acres for open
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

      <section className="about-office" aria-labelledby="about-office-heading">
        <div className="container">
          <div className="about-office__header">
            <div>
              <h2 id="about-office-heading" className="heading-display about-office__title">Our Office</h2>
              <address>{siteConfig.contact.addressDisplay}</address>
            </div>
            <Link to="/contact" className="btn btn--outline-gold">Office Details</Link>
          </div>

          <div className="about-office__gallery">
            <div className="about-office__photo">
              <img className="site-photo" src={officeSign} alt="Sri Jaya Bhoomi sign on the marble reception wall" loading="lazy" decoding="async" />
            </div>
            <div className="about-office__photo">
              <img className="site-photo" src={officeInterior} alt="Wood-paneled sales office with visitor seating and workstations" loading="lazy" decoding="async" />
            </div>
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
