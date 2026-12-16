const tickerItems = [
  '24 ACRES · BHIMARAM FLAGSHIP',
  '250 SQ YD · PLANNED COTTAGE PLOTS',
  'SUVIGNYA ENCLAVE · RESIDENTIAL OPEN PLOTS',
  'MARUTHI TOWNSHIP · RESIDENTIAL OPEN PLOTS',
  'GUIDED SITE VISITS · MANCHERIAL AREA',
];

export default function MarqueeTicker() {
  return (
    <div className="marquee-ticker" aria-label="Development highlights">
      <div className="marquee-ticker__track">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="marquee-ticker__group"
            aria-hidden={dup === 1 ? 'true' : undefined}
          >
            {tickerItems.map((item) => (
              <span key={`${dup}-${item}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '48px' }}>
                <span className="marquee-ticker__item">{item}</span>
                <span className="marquee-ticker__dot" aria-hidden="true">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
