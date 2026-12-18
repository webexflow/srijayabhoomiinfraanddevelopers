import { useRef } from 'react';
import { Link } from 'react-router-dom';
import enlargeIcon from '../../assets/brand/enlarge.svg';

export default function VentureLayout({ venture }) {
  const dialog = useRef(null);
  const { title, subtitle, image, pdf, siteAllocation, enhanced, sourceImage, signatures } = venture.masterPlan;
  const titleId = venture.slug + '-plan-title';
  const dialogTitleId = venture.slug + '-plan-dialog-title';
  const imageAlt = (enhanced ? 'Enhanced ' : 'Original ') + venture.name + ' layout with plot numbers, road labels, and boundaries';

  const signatureSection = signatures && (
    <figure className="venture-layout__signatures">
      <figcaption>Officials’ signatures from the original layout</figcaption>
      <a href={signatures.image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${venture.name} original layout with officials’ signatures`}>
        <svg viewBox={signatures.viewBox} role="img" aria-label={`Original officials’ signatures and designations for ${venture.name}`}>
          <image href={signatures.image} width={signatures.width} height={signatures.height} />
        </svg>
      </a>
      <p>View the complete original layout and its conditions by selecting the signatures.</p>
    </figure>
  );

  const originalLink = (
    <a href={pdf ?? image} className="master-plan-enlarge-btn" target="_blank" rel="noopener noreferrer">
      {pdf ? 'Open Layout PDF' : enhanced ? 'Open Enhanced Plan' : 'Open Original Plan'}
    </a>
  );

  return (
    <section className="master-plan-card venture-layout" aria-labelledby={titleId}>
      <div className="master-plan-card__header">
        <div>
          <h3 id={titleId} className="heading-display venture-layout__title">{title}</h3>
          <p className="master-plan-card__subtitle">{subtitle}</p>
        </div>
        <button type="button" className="master-plan-enlarge-btn" onClick={() => dialog.current.showModal()}>
          <img src={enlargeIcon} alt="" width={18} height={18} />
          Enlarge Layout
        </button>
      </div>

      <div className="venture-layout__sheet">
        <img className="master-plan-image" src={image} alt={imageAlt} loading="lazy" decoding="async" />
        {signatureSection}
      </div>

      <div className="master-plan-card__footer">
        <div className="venture-layout__links">
          {originalLink}
          {sourceImage && (
            <a href={sourceImage} className="master-plan-enlarge-btn" target="_blank" rel="noopener noreferrer">
              View Original Draft Plan
            </a>
          )}
        </div>
        <Link to={'/contact?venture=' + venture.slug} className="btn btn--primary">
          Book a Site Visit
        </Link>
      </div>

      <dialog ref={dialog} className="layout-modal brochure-layout-dialog" aria-labelledby={dialogTitleId}>
        <div className="layout-modal__header">
          <h3 id={dialogTitleId} className="master-plan-card__title">{title}</h3>
          <form method="dialog">
            <button type="submit" className="layout-modal__close" aria-label="Close enlarged layout">
              <span className="material-icon" aria-hidden="true">close</span>
            </button>
          </form>
        </div>
        <img className="master-plan-image" src={image} alt={imageAlt} loading="lazy" />
        {signatureSection}
        {siteAllocation && <p className="site-views__caption">{siteAllocation}</p>}
        {originalLink}
      </dialog>
    </section>
  );
}
