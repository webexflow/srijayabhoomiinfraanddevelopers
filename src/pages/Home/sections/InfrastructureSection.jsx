const features = [
  {
    icon: 'straighten',
    title: 'Clear Plot Demarcation',
    description:
      'Physical survey stones and marked plot boundaries ready for on-site verification.',
  },
  {
    icon: 'add_road',
    title: 'Internal Paved Roads',
    description:
      'Wide internal roads connecting every residential plot to the main approach corridor.',
  },
  {
    icon: 'villa',
    title: 'Planned Resort & Cottages',
    description:
      "Bhimaram's 24-acre master plan includes a planned resort and planned cottage enclave.",
  },
  {
    icon: 'grid_view',
    title: '250 Sq Yd Cottage Plots',
    description:
      'Standardized 250 sq yd residential plots designed for comfortable family living.',
  },
  {
    icon: 'map',
    title: 'Approved Layout Review',
    description:
      'Inspect master layout plans and boundary measurements directly with our team.',
  },
  {
    icon: 'directions_walk',
    title: 'Guided Site Visits',
    description:
      'Walk Luxettipet, Mandamarri, or Bhimaram in person before making any commitment.',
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
          <p className="eyebrow">SURVEYED INFRASTRUCTURE</p>
          <h2 id="home-infra-heading" className="heading-display home-infra__title">
            Every Detail Planned for{' '}
            <em className="heading-italic-gold">Lasting Value</em>
          </h2>
          <p className="home-infra__subtitle">
            Grounded in physical site demarcation, internal road access, and
            transparent documentation across every Mancherial venture.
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
