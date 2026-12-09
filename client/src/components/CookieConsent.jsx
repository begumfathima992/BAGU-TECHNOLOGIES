import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const CONSENT_KEY = "codexa-cookie-choice";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(!window.localStorage.getItem(CONSENT_KEY));
    } catch {
      setVisible(true);
    }
  }, []);

  function choose(value) {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Storage unavailable (e.g. private mode): hide the banner for this visit only.
    }
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <aside className="cookie" aria-label="Cookie preferences">
      <strong>Your privacy</strong>
      <p>We only use essential browser storage to remember this choice. No advertising or tracking cookies. <Link to="/cookies">Cookie policy</Link></p>
      <div className="cookie-actions">
        <button type="button" className="btn btn--primary" onClick={() => choose("all")}>Accept</button>
        <button type="button" className="btn btn--outline" onClick={() => choose("essential")}>Essential only</button>
      </div>
    </aside>
  );
}
