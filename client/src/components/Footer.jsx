import { Link } from "react-router-dom";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa6";
import Logo from "./Logo.jsx";
import { company } from "../data/site.js";
import { services } from "../data/services.js";

const socialIcons = [
  ["instagram", "Instagram", FaInstagram],
  ["tiktok", "TikTok", FaTiktok],
  ["facebook", "Facebook", FaFacebookF],
  ["linkedin", "LinkedIn", FaLinkedinIn]
];

const quickLinks = [
  ["About us", "/about"],
  ["Portfolio", "/portfolio"],
  ["Industries", "/industries"],
  ["Free website score", "/tools/website-score"],
  ["Contact", "/contact"]
];

export default function Footer() {
  const socials = socialIcons.filter(([key]) => company.socials[key]);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Logo />
            <p>{company.legalName} designs and builds websites, mobile apps and custom software for growing businesses across the UK.</p>
            {socials.length > 0 && (
              <ul className="social-list" aria-label="Social media">
                {socials.map(([key, label, SocialIcon]) => (
                  <li key={key}>
                    <a href={company.socials[key]} target="_blank" rel="noopener noreferrer" aria-label={`${company.name} on ${label}`}>
                      <SocialIcon size={17} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-labelledby="footer-services">
            <h2 className="footer-heading" id="footer-services">Services</h2>
            <ul className="footer-links">
              {services.map((service) => (
                <li key={service.slug}><Link to={`/services/${service.slug}`}>{service.title}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-quick">
            <h2 className="footer-heading" id="footer-quick">Quick links</h2>
            <ul className="footer-links">
              {quickLinks.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}
            </ul>
          </nav>

          <div>
            <h2 className="footer-heading">Contact</h2>
            <address>
              <ul className="footer-contact">
                <li><MapPin size={17} aria-hidden="true" /><a href={company.mapUrl} target="_blank" rel="noopener noreferrer">{company.address}</a></li>
                {company.phone && <li><Phone size={17} aria-hidden="true" /><a href={company.phoneHref || undefined}>{company.phone}</a></li>}
                {company.email && <li><Mail size={17} aria-hidden="true" /><a href={`mailto:${company.email}`}>{company.email}</a></li>}
                <li><Clock3 size={17} aria-hidden="true" /><span>{company.openingHours}</span></li>
              </ul>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {company.name}. All rights reserved.{company.companyNumber && ` ${company.legalName} · Company no. ${company.companyNumber}`}</p>
          <ul className="footer-legal">
            <li><Link to="/privacy">Privacy policy</Link></li>
            <li><Link to="/cookies">Cookie policy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
