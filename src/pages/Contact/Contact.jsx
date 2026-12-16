import { Link } from 'react-router-dom';
import arrowGold from '../../assets/brand/arrow-gold.svg';
import facebookIcon from '../../assets/brand/facebook.svg';
import instagramIcon from '../../assets/brand/instagram.svg';
import { siteConfig } from '../../config/site';
import { ventures } from '../Venture/ventures';
import EnquiryForm from './EnquiryForm';
import './contact.css';

const mapQuery = encodeURIComponent(siteConfig.contact.mapQuery);
const salesOfficeMapUrl = 'https://www.google.com/maps/search/?api=1&query=' + mapQuery;
const salesOfficeEmbedUrl = 'https://maps.google.com/maps?output=embed&q=' + mapQuery;

export default function Contact() {
  return (
    <>
      <section className="contact-hero" aria-labelledby="contact-page-heading">
        <div className="container">
          <div className="contact-hero__grid">
            <div className="contact-info-col">
              <div className="contact-info-col__intro">
                <p className="eyebrow">SITE VISIT &amp; ENQUIRIES</p>
                <h1
                  id="contact-page-heading"
                  className="heading-display contact-info-col__title"
                >
                  Speak to Our Team
                </h1>
                <p className="contact-info-col__lead">
                  Ask about Suvignya Enclave, Maruthi Township, or Vihanga (Bhimaram), or arrange a
                  guided site visit.
                </p>
              </div>

              <div className="sales-office-card">
                <h2 className="sales-office-card__title">Sales Office</h2>
                <div className="sales-office-card__list">
                  <p>
                    Phone:{' '}
                    {siteConfig.contact.phoneHref ? (
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="sales-office-card__link"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    ) : (
                      siteConfig.contact.phoneDisplay
                    )}
                  </p>
                  <p>
                    WhatsApp:{' '}
                    {siteConfig.contact.whatsappHref ? (
                      <a
                        href={siteConfig.contact.whatsappHref}
                        className="sales-office-card__link"
                      >
                        {siteConfig.contact.whatsappDisplay}
                      </a>
                    ) : (
                      siteConfig.contact.whatsappDisplay
                    )}
                  </p>
                  <p>
                    Email:{' '}
                    {siteConfig.contact.emailHref ? (
                      <a
                        href={siteConfig.contact.emailHref}
                        className="sales-office-card__link"
                      >
                        {siteConfig.contact.emailDisplay}
                      </a>
                    ) : (
                      siteConfig.contact.emailDisplay
                    )}
                  </p>
                  <p>Address: {siteConfig.contact.addressDisplay}</p>
                  <p>Office timings: {siteConfig.contact.hoursDisplay}</p>
                </div>

                <div className="sales-office-card__socials">
                  {siteConfig.socialLinks.map((social) => {
                    const icon =
                      social.label === 'Instagram' ? instagramIcon : facebookIcon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={social.ariaLabel}
                        className="sales-office-card__social-link"
                      >
                        <img src={icon} alt="" width={18} height={18} />
                        <span>{social.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="contact-form-col">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section
        className="contact-locations"
        aria-labelledby="sales-office-map-heading"
      >
        <div className="container contact-locations__stack">
          <div className="map-card">
            <div className="map-card__header">
              <div>
                <h2 id="sales-office-map-heading" className="map-card__title">
                  Sales Office Map
                </h2>
                <p className="map-card__subtitle">
                  {siteConfig.brand.region} · {siteConfig.contact.addressDisplay}
                </p>
              </div>

              <a
                href={salesOfficeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-card__pin-link"
              >
                <span>Open in Google Maps</span>
                <span className="material-icon" aria-hidden="true">
                  location_on
                </span>
              </a>
            </div>

            <iframe
              className="map-card__embed"
              title="Sales office map at the Mall of Mancherial"
              src={salesOfficeEmbedUrl}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="directions-section">
            <div>
              <h2 className="directions-section__title">Venture Directions</h2>
              <p className="directions-section__subtitle">
                Site location links for each confirmed venture in the Mancherial
                area.
              </p>
            </div>

            <div className="directions-grid">
              {ventures.map((venture) => (
                <article key={venture.slug} className="direction-card">
                  {venture.logo && (
                    <img
                      className="direction-card__watermark"
                      src={venture.logo}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div>
                    <h3 className="direction-card__title">{venture.name}</h3>
                    <p className="direction-card__note">
                      {venture.directionsNote}
                    </p>
                  </div>

                  {venture.directionsUrl ? (
                    <a
                      href={venture.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="direction-card__link"
                    >
                      <span>Get Directions</span>
                      <img src={arrowGold} alt="" width={18} height={18} />
                    </a>
                  ) : (
                    <Link
                      to={`/venture#${venture.slug}`}
                      className="direction-card__link"
                    >
                      <span>View Venture</span>
                      <img src={arrowGold} alt="" width={18} height={18} />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
