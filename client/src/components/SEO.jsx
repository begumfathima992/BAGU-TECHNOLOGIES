import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function SEO({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = `${title} | Bagu Technologies`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${title} | Bagu Technologies`);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);

    const canonicalUrl = `https://bagutechnologies.co.uk${pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
  }, [title, description, pathname]);
  return null;
}
