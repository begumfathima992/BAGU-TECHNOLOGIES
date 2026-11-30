import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo.jsx";
import { company } from "../data/site.js";
import { serviceMenuGroups } from "../data/services.js";
import { industries } from "../data/industries.js";

const aboutLinks = [["Our story", "/about#story"], ["Our approach", "/about#approach"], ["Our values", "/about#values"]];

export default function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(null);
  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const showMenu = (id) => {
    clearCloseTimer();
    setOpenMenu(id);
  };
  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => {
      setOpenMenu("");
      closeTimer.current = null;
    }, 150);
  };
  const close = () => {
    clearCloseTimer();
    setMobileOpen(false);
    setOpenMenu("");
  };

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 8);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    close();
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => () => clearCloseTimer(), []);

  const toggleMenu = (id) => {
    clearCloseTimer();
    setOpenMenu((current) => current === id ? "" : id);
  };
  const menuProps = (id) => ({
    onMouseEnter: () => {
      if (!window.matchMedia("(max-width: 760px)").matches) showMenu(id);
    },
    onMouseLeave: () => {
      if (!window.matchMedia("(max-width: 760px)").matches) scheduleClose();
    },
    onFocus: () => {
      if (!window.matchMedia("(max-width: 760px)").matches) showMenu(id);
    },
    onKeyDown: (event) => {
      if (event.key === "Escape") {
        clearCloseTimer();
        setOpenMenu("");
        event.currentTarget.querySelector(".nav-menu-trigger")?.focus();
      }
    },
    onBlur: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        clearCloseTimer();
        setOpenMenu("");
      }
    }
  });
  const handleMenuClick = (id) => {
    if (window.matchMedia("(max-width: 760px)").matches) toggleMenu(id);
    else showMenu(id);
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Logo onClick={close} />
        <button className="menu-toggle" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="primary-navigation" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav id="primary-navigation" className={`main-nav ${mobileOpen ? "is-open" : ""}`} aria-label="Primary">
          <NavLink to="/" end onClick={close} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>

          <div className={`nav-dropdown ${openMenu === "services" ? "menu-open" : ""}`} {...menuProps("services")}>
            <button className="nav-link nav-menu-trigger" aria-expanded={openMenu === "services"} aria-controls="services-mega-menu" onClick={() => handleMenuClick("services")}>Services <ArrowDown size={14} /></button>
            <div className="mega-menu services-mega" id="services-mega-menu" onMouseEnter={() => showMenu("services")} onMouseLeave={scheduleClose}>
              <div className="mega-services-grid">
                {serviceMenuGroups.map((group) => <div className="mega-column" key={group.title}>
                  <Link className="mega-heading" to={group.path} onClick={close}>{group.title}<ArrowUpRight size={14} /></Link>
                {group.links.map((item) => <Link key={item.label} to={item.path} onClick={close}>{item.label}</Link>)}
                </div>)}
                <Link to="/tools/website-score" className="mega-callout" onClick={close}>
                  <span className="eyebrow">Free online tool</span>
                  <strong>Not sure where to start?</strong>
                  <span>Get a free website score</span>
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>

          <div className={`nav-dropdown ${openMenu === "industries" ? "menu-open" : ""}`} {...menuProps("industries")}>
            <button className="nav-link nav-menu-trigger" aria-expanded={openMenu === "industries"} aria-controls="industries-mega-menu" onClick={() => handleMenuClick("industries")}>Industries <ArrowDown size={14} /></button>
            <div className="mega-menu industries-mega" id="industries-mega-menu" onMouseEnter={() => showMenu("industries")} onMouseLeave={scheduleClose}>
              <div className="mega-industries-grid">
                {industries.map((industry) => <Link key={industry.slug} to={`/industries/${industry.slug}`} onClick={close}>{industry.title}<ArrowUpRight size={14} /></Link>)}
                <Link to="/industries" className="mega-all-link" onClick={close}>All sectors <ArrowUpRight size={14} /></Link>
              </div>
            </div>
          </div>

          <div className={`nav-dropdown ${openMenu === "work" ? "menu-open" : ""}`} {...menuProps("work")}>
            <button className="nav-link nav-menu-trigger" aria-expanded={openMenu === "work"} aria-controls="work-mega-menu" onClick={() => handleMenuClick("work")}>Our work <ArrowDown size={14} /></button>
            <div className="mega-menu small-mega" id="work-mega-menu" onMouseEnter={() => showMenu("work")} onMouseLeave={scheduleClose}>
              <Link to="/our-work?view=projects" onClick={close}>Projects</Link>
              <Link to="/our-work?view=products" onClick={close}>Ready-made products</Link>
            </div>
          </div>

          <div className={`nav-dropdown ${openMenu === "about" ? "menu-open" : ""}`} {...menuProps("about")}>
            <button className="nav-link nav-menu-trigger" aria-expanded={openMenu === "about"} aria-controls="about-mega-menu" onClick={() => handleMenuClick("about")}>About us <ArrowDown size={14} /></button>
            <div className="mega-menu small-mega" id="about-mega-menu" onMouseEnter={() => showMenu("about")} onMouseLeave={scheduleClose}>
              {aboutLinks.map(([label, path]) => <Link key={path} to={path} onClick={close}>{label}</Link>)}
            </div>
          </div>

          <div className="mobile-header-actions">
            {company.phoneHref && <a className="header-phone-link" href={company.phoneHref} onClick={close}><Phone size={16} />{company.phone}</a>}
            <Link className="button button-small nav-cta" to="/contact" onClick={close}>Book a free consultation <ArrowUpRight size={16} /></Link>
          </div>
        </nav>
        <div className="desktop-header-actions">
          {company.phoneHref && <a className="header-phone-link" href={company.phoneHref}><Phone size={16} />{company.phone}</a>}
          <Link className="button button-small nav-cta" to="/contact">Book a free consultation <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </header>
  );
}
