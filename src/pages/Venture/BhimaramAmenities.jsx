import brochure from '../../assets/images/bhimaram/BROCHURE_Vihanga.pdf';

const imageFiles = import.meta.glob('../../assets/images/bhimaram/*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
});

const amenities = [
  ['clubhouse-gate', 'Clubhouse arch'],
  ['clubhouse', 'Clubhouse and AC banquet hall'],
  ['swimming-pool', 'Swimming pool'],
  ['meditation-hall', 'Buddha meditation hall'],
  ['cafeteria', 'Pool-view cafeteria area'],
  ['party-deck', 'Pool-view party deck'],
  ['rain-dance', 'Rain dance'],
  ['wooden-cottages', 'Wooden cottages'],
  ['open-lawn', 'Open lawn'],
  ['open-theater', 'Open theater'],
  ['adiyogi-statue', 'Adiyogi statue'],
  ['play-area', 'Children’s play area'],
  ['indoor-games', 'Indoor games'],
  ['outdoor-games', 'Outdoor games'],
  ['jogging-track', 'Jogging track'],
  ['open-gym', 'Open gym'],
  ['campfire', 'Campfire area'],
  ['candlelight-dinner', 'Candlelight dinner'],
  ['photo-spots', 'Photo shoot points'],
  ['cycling', 'Cycling'],
  ['trekking', 'Trekking'],
];

export default function BhimaramAmenities() {
  return (
    <section className="brochure-amenities" aria-labelledby="bhimaram-amenities-heading">
      <div className="brochure-amenities__header">
        <div>
          <h3 id="bhimaram-amenities-heading" className="heading-display brochure-amenities__title">
            Planned Resort Amenities
          </h3>
          <p className="site-photo-note">Illustrations from the Vihanga project brochure</p>
        </div>
        <a className="master-plan-enlarge-btn" href={brochure} target="_blank" rel="noopener noreferrer">
          View Brochure PDF
        </a>
      </div>
      <div className="brochure-amenities__grid">
        {amenities.map(([imageName, title]) => (
          <figure className="brochure-amenity" key={imageName}>
            <div className="brochure-amenity__image">
              <img
                src={imageFiles['../../assets/images/bhimaram/' + imageName + '.jpg']}
                className="site-photo"
                loading="lazy"
                decoding="async"
                alt=""
              />
            </div>
            <figcaption>{title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
