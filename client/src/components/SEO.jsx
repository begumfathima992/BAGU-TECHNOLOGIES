import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { company } from "../data/site.js";

const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute("content", value);

// Updates the page title, description, canonical link and social preview tags per route.
export default function SEO({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${company.name}` : `${company.name} | Software, Web & Mobile Development`;
    const url = `${company.siteUrl}${pathname === "/" ? "/" : pathname}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = url;
  }, [title, description, pathname]);

  return null;
}
