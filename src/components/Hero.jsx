function Hero({ data }) {
  if (!data) return null;

  // Direct fields
  const badge       = data.hero_badge;
  const title       = data.hero_title ?? data.title;
  const description = data.description;

  // cta_primary: { cta_primary_label, cta_secondary_url: { href } }
  const primaryLabel = data.cta_primary?.cta_primary_label;
  const primaryUrl   = data.cta_primary?.cta_secondary_url?.href ?? "/blog";

  // cta_secondary: { cta_secondary_label, cta_secondary_url: { href } }
  const secondaryLabel = data.cta_secondary?.cta_secondary_label;
  const secondaryUrl   = data.cta_secondary?.cta_secondary_url?.href ?? "#";

  // stats: [{ stats1: { number, value, _metadata } }, ...]
  // each item has one dynamic key (stats1, stats2 ...) — pick its value
  const stats = (data.stats ?? [])
    .map(item => {
      const key  = Object.keys(item).find(k => k !== "_metadata");
      const stat = key ? item[key] : null;
      return stat ? { number: stat.number, label: stat.label ?? stat.value } : null;
    })
    .filter(Boolean);

  return (
    <section className="hero">
      <div className="hero-inner">
        {badge && (
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            {badge}
          </div>
        )}

        {title && (
          <h1><span className="highlight">{title}</span></h1>
        )}

        {description && <p>{description}</p>}

        {(primaryLabel || secondaryLabel) && (
          <div className="hero-actions">
            {primaryLabel && (
              <a href={primaryUrl} className="btn-primary">{primaryLabel} ↗</a>
            )}
            {secondaryLabel && (
              <a href={secondaryUrl} className="btn-secondary" target="_blank" rel="noreferrer">
                {secondaryLabel}
              </a>
            )}
          </div>
        )}

        {stats.length > 0 && (
          <div className="hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Hero;
