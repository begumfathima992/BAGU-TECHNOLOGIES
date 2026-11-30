import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServiceCard({ icon: Icon, title, text, path = "/services" }) {
  return <article className="service-card">
    <span className="service-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
    <h3>{title}</h3><p>{text}</p>
    <Link to={path} aria-label={`Learn about ${title}`}>Explore service <ArrowUpRight size={16} /></Link>
  </article>;
}
