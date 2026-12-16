const features = [
  {
    icon: 'straighten',
    title: 'Numbered Plot Layouts',
    description:
      'Review the numbered plots and boundaries shown on the venture plans.',
  },
  {
    icon: 'add_road',
    title: 'Roads and Open Space',
    description:
      'The Suvignya Enclave and Maruthi Township plans identify road areas and open space.',
  },
  {
    icon: 'villa',
    title: 'Planned Resort & Cottages',
    description:
      "Vihanga (Bhimaram)'s 24-acre master plan includes a planned resort and planned cottage enclave.",
  },
  {
    icon: 'grid_view',
    title: 'Vihanga Cottage Plots',
    description:
      'Standardized 250 sq yd residential plots designed for comfortable family living.',
  },
  {
    icon: 'map',
    title: 'Layout Plan Review',
    description:
      'Inspect master layout plans and boundary measurements directly with our team.',
  },
  {
    icon: 'directions_walk',
    title: 'Guided Site Visits',
    description:
      'Walk Suvignya Enclave, Maruthi Township, or Vihanga (Bhimaram) in person before making any commitment.',
  },
];

export default function InfrastructureSection() {
  return (
    <section
      className="home-infra"
      aria-labelledby="home-infra-heading"
    >
      <div className="container">
        <div className="home-infra__header">
          <p className="eyebrow">VENTURE DETAILS</p>
          <h2 id="home-infra-heading" className="heading-display home-infra__title">
            Every Detail Planned for{' '}
            <em className="heading-italic-gold">Lasting Value</em>
          </h2>
          <p className="home-infra__subtitle">
            Explore the layouts, plot areas, and project details for each venture.
          </p>
        </div>

        <div className="home-infra__grid">
          {features.map((item) => (
            <article key={item.title} className="infra-card">
              <span
                className="material-icon infra-card__icon"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <h3 className="infra-card__title">{item.title}</h3>
              <p className="infra-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
