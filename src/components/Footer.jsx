function Footer({ data }) {
  const brand    = data?.footer_brand    ?? data?.site_name ?? data?.title ?? "ContentSite";
  const tagline  = data?.footer_tagline  ?? data?.footer_text;
  const powered  = data?.powered_by_label ?? "Content delivered by Contentstack";

  return (
    <footer className="footer">
      <div className="powered-by">
        <span className="cs-logo">CS</span>
        {powered}
      </div>
      <p>
        © {new Date().getFullYear()}{" "}
        <span className="footer-brand">{brand}</span>
        {tagline && `. ${tagline}`}
      </p>
    </footer>
  );
}

export default Footer;
