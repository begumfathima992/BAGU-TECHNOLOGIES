// Company details used across the whole site.
// Anything left as an empty string ("") is hidden on the site until you fill it in.
export const company = {
  name: "Codexa",
  legalName: "Codexa Technologies",
  // Public website address, used for canonical links and social previews. Update when the domain is live.
  siteUrl: "https://www.codexa.co.uk",
  address: "393 Green Street, London E13 9AU",
  addressNote: "Opposite Upton Park Station",
  mapUrl: "https://maps.google.com/?q=393+Green+Street+London+E13+9AU",
  phone: "",          // e.g. "020 1234 5678"
  phoneHref: "",      // e.g. "tel:+442012345678"
  email: "",          // e.g. "hello@codexa.co.uk"
  companyNumber: "",  // Companies House number, shown in the footer when set
  openingHours: "Monday to Friday, 9am–6pm",
  socials: {
    instagram: "",    // full profile URLs, e.g. "https://www.instagram.com/codexa"
    tiktok: "",
    facebook: "",
    linkedin: ""
  }
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" }
];

// Trust bar on the home page. Numeric values count up when they scroll into view.
export const stats = [
  { value: 15, suffix: "+", label: "Projects delivered", icon: "Rocket" },
  { text: "UK-based", label: "London team, UK-wide clients", icon: "MapPin" },
  { text: "End-to-end", label: "From first idea to ongoing support", icon: "LifeBuoy" },
  { text: "Fast turnaround", label: "Replies within one working day", icon: "Zap" }
];
