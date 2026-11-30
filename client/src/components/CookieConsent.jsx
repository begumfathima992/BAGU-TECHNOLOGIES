import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

const CONSENT_KEY = "bagu-cookie-choice";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(!window.localStorage.getItem(CONSENT_KEY));
    } catch (error) {
      console.warn("Cookie preference storage is unavailable:", error);
      setVisible(true);
    }
  }, []);

  function choose(value) {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch (error) {
      console.warn("Cookie preference could not be saved:", error);
    }
    setVisible(false);
  }

  if (!visible) return null;
  return <aside className="cookie-consent" aria-label="Cookie preferences">
    <div><strong>Cookie preferences</strong><p>We use essential local storage to remember your choice. No advertising cookies are used. <Link to="/cookies">Read our cookie policy</Link>.</p></div>
    <div className="cookie-actions"><button type="button" className="cookie-essential" onClick={() => choose("essential")}>Essential only</button><button type="button" className="cookie-accept" onClick={() => choose("all")}>Accept all</button></div>
    <button type="button" className="cookie-close" aria-label="Dismiss cookie notice" onClick={() => choose("essential")}><X size={16} /></button>
  </aside>;
}
