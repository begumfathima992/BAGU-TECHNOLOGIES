import { Link } from "react-router-dom";

export default function Logo({ onClick }) {
  return <Link className="brand" to="/" aria-label="Bagu Technologies home" onClick={onClick}><img src="/logo.svg" alt="Bagu Technologies" width="222" height="45" /></Link>;
}
