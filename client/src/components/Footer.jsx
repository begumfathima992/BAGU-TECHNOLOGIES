import { ArrowUpRight, Facebook, Instagram, Linkedin, MapPin, Phone, Clock3, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../data/site.js";
import Logo from "./Logo.jsx";
import { serviceMenuGroups } from "../data/services.js";

export default function Footer() {
  return (
    <footer className="site-footer"><div className="container">
      <div className="footer-main">
        <div className="footer-brand"><Logo /><p>Software engineering and digital products for ambitious organisations. Based in London, working across the UK.</p>
          <p className="footer-address"><MapPin size={16} />{company.address}</p>
          <p className="footer-hours"><Clock3 size={16} />{company.openingHours}</p>
          {company.phoneHref && <a className="footer-contact-link" href={company.phoneHref}><Phone size={16} />{company.phone}</a>}
          {!company.phoneHref && <p className="footer-contact-link"><Phone size={16} />{company.phone}</p>}
          {company.emailHref ? <a className="footer-contact-link" href={company.emailHref}><Mail size={16} />{company.email}</a> : <p className="footer-contact-link"><Mail size={16} />{company.email}</p>}
          <div className="social-links" aria-label="Social media">
            <a href={company.socials.Instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={18} /></a>
            <a href={company.socials.TikTok} aria-label="TikTok" target="_blank" rel="noreferrer"><span className="tiktok-mark">♪</span></a>
            <a href={company.socials.Facebook} aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={18} /></a>
            <a href={company.socials.LinkedIn} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
          </div>
        </div>
        <nav className="footer-col" aria-label="Services"><h2>Services</h2>{serviceMenuGroups.map((service) => <Link key={service.key || service.title} to={service.path}>{service.title}</Link>)}<Link to="/services">All services</Link></nav>
        <nav className="footer-col" aria-label="Explore"><h2>Explore</h2><Link to="/industries">Industries</Link><Link to="/our-work?view=projects">Projects</Link><Link to="/our-work?view=products">Ready-made products</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></nav>
        <nav className="footer-col" aria-label="Legal"><h2>Legal</h2><Link to="/privacy">Privacy policy</Link><Link to="/cookies">Cookie policy</Link><Link to="/terms">Terms</Link><Link to="/tools/website-score">Website score</Link></nav>
      </div>
      <div className="footer-bottom"><p>© 2026 Bagu Technologies Limited. All rights reserved.</p><span>{company.address}</span></div>
    </div></footer>
  );
}
