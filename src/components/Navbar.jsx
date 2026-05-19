function Navbar({ data }) {
  const brandName = data?.navbar_brand ?? data?.title ?? "ContentSite";

  // navbar_links: [{ nav_links: { lable, url: { href }, is_cta } }, ...]
  const links = (data?.navbar_links ?? []).map(item => item.nav_links).filter(Boolean);

  // cta: { cta_label, cta_url: { href } }
  const ctaLabel = data?.cta?.cta_label;
  const ctaUrl   = data?.cta?.cta_url?.href ?? "/";

  return (
    <nav className="navbar">
      <a href="/" className="navbar-brand">
        <div className="navbar-logo-icon">{brandName.charAt(0).toUpperCase()}</div>
        <span className="navbar-brand-name">{brandName}</span>
      </a>

      <div className="navbar-links">
        {links.map((link, i) => (
          <a
            key={i}
            href={link.url?.href ?? "#"}
            className={link.is_cta ? "navbar-cta" : ""}
          >
            {link.lable}
          </a>
        ))}

        {ctaLabel && (
          <a href={ctaUrl} className="navbar-cta">
            {ctaLabel} →
          </a>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
