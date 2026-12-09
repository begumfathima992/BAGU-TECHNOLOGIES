// Portfolio projects: edit this one file to update the Portfolio page and home page.
//
// Fields
//   title        Project name
//   category     One of the values in `projectFilters` (except "All")
//   description  One or two sentences
//   tags         Technologies or features, shown as small pills
//   mockup       Illustration shown when there is no screenshot: web | shop | dashboard | mobile | social
//   variant      0, 1 or 2: small layout change so cards don't all look identical
//   image        Optional screenshot path, e.g. "/images/projects/community-rise.webp" (put files in client/public)
//   link         Optional live URL
//   featured     true = shown on the home page (up to 6)
//   services     Optional service slugs this project relates to (used on service pages)
export const projectFilters = ["All", "Websites", "E-commerce", "Mobile Apps", "Software", "Social Media"];

export const projects = [
  {
    title: "SponsorGuard HRMS",
    category: "Software",
    description: "An HR and sponsor-compliance system for UK sponsor licence holders.",
    tags: ["React", "Node.js", "PostgreSQL", "Cloudflare R2"],
    mockup: "dashboard",
    variant: 0,
    featured: true,
    services: ["software", "cloud-hosting"]
  },
  {
    title: "Community Rise",
    category: "Websites",
    description: "A charity website with a contact system and a plan for learning resources.",
    tags: ["React", "Node/Express", "PostgreSQL", "AWS"],
    mockup: "web",
    variant: 0,
    link: "https://communityrise.uk",
    featured: true,
    services: ["websites", "cloud-hosting"]
  },
  {
    title: "Colony",
    category: "Mobile Apps",
    description: "Restaurant booking and loyalty, from booking through ordering, with an admin panel, mobile app and desktop site.",
    tags: ["React Native", "iOS", "Admin panel"],
    mockup: "mobile",
    variant: 0,
    featured: true,
    services: ["mobile-apps"]
  },
  {
    title: "MN Furniture",
    category: "E-commerce",
    description: "An online furniture store with customer accounts, order management and an address map picker.",
    tags: ["Next.js", "React", "E-commerce"],
    mockup: "shop",
    variant: 0,
    featured: true,
    services: ["ecommerce", "websites"]
  },
  {
    title: "Spire Accountants Ltd",
    category: "Websites",
    description: "An accountancy firm website, plus Instagram setup.",
    tags: ["React", "Node.js", "Instagram"],
    mockup: "web",
    variant: 1,
    link: "https://spireaccountantsltd.co.uk",
    featured: true,
    services: ["websites", "social-media"]
  },
  {
    title: "Hotel Management System",
    category: "Software",
    description: "Hotel bookings, QR-code loyalty points and an administration panel.",
    tags: ["Bookings", "QR loyalty", "Admin"],
    mockup: "dashboard",
    variant: 1,
    featured: true,
    services: ["software", "mobile-apps"]
  },
  {
    title: "Khan Adam Real Estate",
    category: "Software",
    description: "An offline rent-collection system with postcode-based record lookup.",
    tags: ["React", "Node.js", "PostgreSQL"],
    mockup: "dashboard",
    variant: 2,
    services: ["software"]
  },
  {
    title: "Strivera Global",
    category: "Websites",
    description: "A modern website for an IT services company.",
    tags: ["React", "Node.js", "Render"],
    mockup: "web",
    variant: 2,
    services: ["websites", "cloud-hosting"]
  },
  {
    title: "Signature International Services",
    category: "Websites",
    description: "A corporate website with a bright, light visual identity.",
    tags: ["React", "Vite"],
    mockup: "web",
    variant: 0,
    services: ["websites"]
  },
  {
    title: "HH Cosmetics",
    category: "E-commerce",
    description: "An online store for beauty and cosmetics products.",
    tags: ["E-commerce", "Web design"],
    mockup: "shop",
    variant: 1,
    services: ["ecommerce", "social-media"]
  },
  {
    title: "No1 Aesthetics",
    category: "Websites",
    description: "A welcoming website for an aesthetics clinic.",
    tags: ["Web design", "Healthcare"],
    mockup: "web",
    variant: 1,
    services: ["websites"]
  },
  {
    title: "E-commerce mobile app",
    category: "Mobile Apps",
    description: "A mobile shopping experience connected to a Node.js backend.",
    tags: ["React Native", "Node.js", "E-commerce"],
    mockup: "mobile",
    variant: 1,
    services: ["mobile-apps", "ecommerce"]
  },
  {
    title: "DVLA website project",
    category: "Websites",
    description: "A website project delivered for the DVLA.",
    tags: ["Web development"],
    mockup: "web",
    variant: 2,
    services: ["websites"]
  },
  {
    title: "Ready-to-demo products",
    category: "Software",
    description: "Demonstration-ready products for salon management, dental appointments, garages and aesthetic clinics.",
    tags: ["Salon", "Dental", "Garage", "Clinic"],
    mockup: "dashboard",
    variant: 0,
    services: ["software"]
  },
  {
    title: "Nisa Local social media",
    category: "Social Media",
    description: "Social media support for a local store, including AI-generated product images and Deliveroo and Uber Eats listings.",
    tags: ["Content", "AI visuals", "Listings"],
    mockup: "social",
    variant: 0,
    services: ["social-media"]
  }
];
