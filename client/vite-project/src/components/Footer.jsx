import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark small" aria-hidden="true">
            <span className="brand-mark-inner">✂</span>
          </span>
          <span className="footer-copy">
            © {year} Ultimate Barber Shop. All rights reserved.
          </span>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}

