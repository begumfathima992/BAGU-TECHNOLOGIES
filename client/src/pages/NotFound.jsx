import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" description="The page you were looking for could not be found." />
      <PageHero
        eyebrow="404 error"
        title="Sorry, we can’t find that page"
        text="The page may have moved or no longer exists. Try one of the links below."
        actions={<>
          <Link to="/" className="btn btn--primary">Back to home <ArrowRight size={18} /></Link>
          <Link to="/contact" className="btn btn--outline-light">Contact us</Link>
        </>}
      />
    </>
  );
}
