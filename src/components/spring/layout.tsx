import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Menu, X, MessageSquare, ArrowRight } from "lucide-react";
import { Brand } from "./brand";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "SAP Blog" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" aria-label="SPRING Consultancy home">
          <Brand />
        </Link>
        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="button nav-cta">
          Make an Appointment <ArrowUpRight size={16} />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" aria-label="SPRING Consultancy home">
              <Brand />
            </Link>
            <p>
              Enterprise expertise.
              <br />A genuinely personal partnership.
            </p>
            <span className="location-label">
              <span className="status-dot" /> Based in Sri Lanka. Built for your business.
            </span>
          </div>
          <div>
            <h3>Explore</h3>
            {links.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Our expertise</h3>
            <Link to="/services">SAP Implementation</Link>
            <Link to="/services">Application Support</Link>
            <Link to="/services">Change Requests</Link>
            <Link to="/services">SAP Consulting</Link>
          </div>
          <div className="footer-contact">
            <h3>Let’s move forward.</h3>
            <p>
              Have a challenge in mind?
              <br />
              We’d love to hear about it.
            </p>
            <Link to="/contact" className="footer-cta">
              Start a conversation <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} SPRING Consultancy. All rights reserved.</span>
          <div>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function QuickContact() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <div className="quick-contact">
      {open && (
        <div className="quick-panel">
          <span className="eyebrow">LET’S TALK SAP</span>
          <h3>A challenge worth solving?</h3>
          <p>Tell us what your business needs. We’ll take it from there.</p>
          <Link to="/contact" className="button" onClick={() => setOpen(false)}>
            Request a consultation <ArrowRight size={16} />
          </Link>
        </div>
      )}
      <button
        type="button"
        className="quick-button"
        aria-label={open ? "Close quick contact" : "Open quick contact"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
      </button>
      <button
        type="button"
        className="back-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={17} />
      </button>
    </div>
  );
}