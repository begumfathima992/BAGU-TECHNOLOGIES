import { lazy, Suspense } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import AskBagu from "./components/AskBagu.jsx";
import CookieConsent from "./components/CookieConsent.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const OurWork = lazy(() => import("./pages/OurWork.jsx"));
const IndustryIndex = lazy(() => import("./pages/Industries.jsx"));
const IndustryPage = lazy(() => import("./pages/IndustryPage.jsx"));
const WebsiteScore = lazy(() => import("./pages/WebsiteScore.jsx"));
const ServicePage = lazy(() => import("./pages/ServicePage.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Legal = lazy(() => import("./pages/Legal.jsx"));

export function FadeIn({ children, className = "" }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 18 }}
    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, ease: "easeOut" }}>{children}</motion.div>;
}

function Loading() { return <div className="loading-state" role="status">Loading page…</div>; }
function NotFound() {
  return <section className="not-found container"><span className="eyebrow">404 · Page not found</span><h1>That page isn’t here.</h1><p>Try the navigation or head back to the home page.</p><Link className="button" to="/">Back home</Link></section>;
}

export default function App() {
  return <>
    <ScrollToTop /><a className="skip-link" href="#main-content">Skip to content</a><Header />
    <main id="main-content"><Suspense fallback={<Loading />}><Routes>
      <Route path="/" element={<Home />} /><Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/websites" element={<ServicePage serviceKey="websites" />} />
      <Route path="/services/mobile-apps" element={<ServicePage serviceKey="mobile-apps" />} />
      <Route path="/services/social-media" element={<ServicePage serviceKey="social-media" />} />
      <Route path="/services/software" element={<ServicePage serviceKey="software" />} />
      <Route path="/projects" element={<Navigate to="/our-work?view=projects" replace />} />
      <Route path="/our-work" element={<OurWork />} />
      <Route path="/industries" element={<IndustryIndex />} /><Route path="/industries/:slug" element={<IndustryPage />} />
      <Route path="/tools/website-score" element={<WebsiteScore />} />
      <Route path="/contact" element={<Contact />} /><Route path="/privacy" element={<Legal type="privacy" />} />
      <Route path="/cookies" element={<Legal type="cookies" />} /><Route path="/terms" element={<Legal type="terms" />} /><Route path="*" element={<NotFound />} />
    </Routes></Suspense></main><Footer /><AskBagu /><CookieConsent />
  </>;
}
