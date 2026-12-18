import { Link } from 'react-router-dom';
import brandLogo from '../../assets/brand/sri-jaya-bhoomi-original.jpeg';
import instagramIcon from '../../assets/brand/instagram.svg';
import facebookIcon from '../../assets/brand/facebook.svg';
import { siteConfig } from '../../config/site';
import { ventures } from '../../pages/Venture/ventures';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand-col">
            <Link
              to="/"
              className="brand-plaque brand-plaque--footer"
              aria-label="Sri Jaya Bhoomi Infra Developers home"
            >
              <img
                src={brandLogo}
                alt=""
                className="brand-plaque__img brand-plaque__img--footer"
              />
            </Link>
            <p className="site-footer__tagline">{siteConfig.brand.tagline}</p>
          </div>

          <div className="site-footer__pages-col">
            <h3 className="site-footer__heading">PAGES</h3>
            <ul className="site-footer__list">
              <li>
                <Link to="/" className="site-footer__link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/venture" className="site-footer__link">
                  Our Ventures
                </Link>
              </li>
              <li>
                <Link to="/about" className="site-footer__link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="site-footer__link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__ventures-col">
            <h3 className="site-footer__heading">OUR VENTURES</h3>
            <ul className="site-footer__list">
              {ventures.map((venture) => (
                <li key={venture.slug}>
                  <Link
                    to={`/venture#${venture.slug}`}
                    className="site-footer__link"
                  >
                    {venture.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__office-col">
            <h3 className="site-footer__heading">SALES OFFICE</h3>
            <div className="site-footer__office-details">
              <p>
                Phone:{' '}
                {siteConfig.contact.phoneHref ? (
                  <a href={siteConfig.contact.phoneHref}>
                    {siteConfig.contact.phoneDisplay}
                  </a>
                ) : (
                  siteConfig.contact.phoneDisplay
                )}
              </p>
              <p>
                Email:{' '}
                {siteConfig.contact.emailHref ? (
                  <a href={siteConfig.contact.emailHref}>
                    {siteConfig.contact.emailDisplay}
                  </a>
                ) : (
                  siteConfig.contact.emailDisplay
                )}
              </p>
              <p>Address: {siteConfig.contact.addressDisplay}</p>
            </div>
            <div className="site-footer__socials">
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
                    className="site-footer__social-link"
                  >
                    <img
                      src={icon}
                      alt=""
                      width={16}
                      height={16}
                      className="site-footer__social-icon"
                    />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>{siteConfig.footer.copyright}</p>
          <p>{siteConfig.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
