import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";

function NavLink({ href, children, onClick }) {
  return (
    <a className="nav-link" href={href} onClick={onClick}>
      {children}
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`topbar ${open ? "open" : ""}`}>
      <div className="container topbar-inner">
        <nav className="topnav left" aria-label="Primary">
          <NavLink href="#services" onClick={close}>
            Services
          </NavLink>
          <NavLink href="#pricing" onClick={close}>
            Pricing
          </NavLink>
          <NavLink href="#gallery" onClick={close}>
            Gallery
          </NavLink>
        </nav>

        <div className="brand-wrap">
          <Logo />
        </div>

        <nav className="topnav right" aria-label="Secondary">
          <NavLink href="#testimonials" onClick={close}>
            Reviews
          </NavLink>
          <NavLink href="#contact" onClick={close}>
            Contact
          </NavLink>
          <a
            href="#contact"
            className="btn btn-primary btn-small"
            onClick={close}
          >
            Book Now
          </a>
        </nav>

        <button
          className="menu-btn"
          type="button"
          aria-label="Open menu"
          aria-expanded={open ? "true" : "false"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="mobile-menu" role="dialog" aria-label="Mobile menu">
        <div className="mobile-menu-inner">
          <NavLink href="#services" onClick={close}>
            Services
          </NavLink>
          <NavLink href="#pricing" onClick={close}>
            Pricing
          </NavLink>
          <NavLink href="#gallery" onClick={close}>
            Gallery
          </NavLink>
          <NavLink href="#testimonials" onClick={close}>
            Reviews
          </NavLink>
          <NavLink href="#contact" onClick={close}>
            Contact
          </NavLink>
          <a href="#contact" className="btn btn-outline block" onClick={close}>
            Book Appointment
          </a>
        </div>
      </div>
    </header>
  );
}

