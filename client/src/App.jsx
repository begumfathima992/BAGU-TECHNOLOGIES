import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import CookieConsent from "./components/CookieConsent.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";

const Services = lazy(() => import("./pages/Services.jsx"));
const ServicePage = lazy(() => import("./pages/ServicePage.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Portfolio = lazy(() => import("./pages/Portfolio.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Industries = lazy(() => import("./pages/Industries.jsx"));
const IndustryPage = lazy(() => import("./pages/IndustryPage.jsx"));
const WebsiteScore = lazy(() => import("./pages/WebsiteScore.jsx"));
const Legal = lazy(() => import("./pages/Legal.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" role="status" aria-label="Loading page" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/industries/:slug" element={<IndustryPage />} />
            <Route path="/tools/website-score" element={<WebsiteScore />} />
            <Route path="/privacy" element={<Legal type="privacy" />} />
            <Route path="/cookies" element={<Legal type="cookies" />} />
            <Route path="/terms" element={<Legal type="terms" />} />
            {/* Old URLs from the previous site */}
            <Route path="/our-work" element={<Navigate to="/portfolio" replace />} />
            <Route path="/projects" element={<Navigate to="/portfolio" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CookieConsent />
    </>
  );
}
