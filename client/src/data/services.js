// The six core services. Each one gets a card on the home page, a row on /services
// and its own detail page at /services/<slug>.
// `icon` and build `icon` values are lucide-react icon names (see components/icons.js).
// `visual` picks the illustration: web | mobile | dashboard | shop | cloud | social.
export const services = [
  {
    slug: "websites",
    title: "Web Development",
    icon: "Code2",
    visual: "web",
    short: "Fast, accessible business websites and web applications that turn visitors into enquiries.",
    features: ["Business and corporate websites", "Landing pages and booking sites", "Customer portals", "Redesigns and speed improvements"],
    heroTitle: "Websites that win trust and turn visitors into customers.",
    heroText: "Make your offer clear, build credibility quickly and give every visitor an obvious next step. We design and engineer websites to support enquiries, bookings and sales.",
    builds: [
      { title: "Business websites", text: "A credible, clear home for your business and services.", icon: "Globe" },
      { title: "Landing pages", text: "Focused pages for campaigns, offers and lead generation.", icon: "MousePointerClick" },
      { title: "Booking websites", text: "Simple appointment and reservation journeys for customers.", icon: "CalendarDays" },
      { title: "Customer portals", text: "Secure self-service areas for your customers and teams.", icon: "PanelsTopLeft" },
      { title: "Website redesigns", text: "A structured refresh of your message, design and performance.", icon: "RefreshCw" },
      { title: "SEO foundations", text: "Clean structure, fast pages and metadata search engines understand.", icon: "Search" }
    ],
    problems: [
      "Visitors leave without enquiring",
      "An outdated design weakens trust",
      "The site is hard to use on a phone",
      "Pages load slowly",
      "Your offer is hard to understand",
      "Content is difficult to update"
    ]
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    icon: "Smartphone",
    visual: "mobile",
    short: "iOS and Android apps for bookings, ordering and loyalty, from first prototype to App Store release.",
    features: ["iOS and Android with React Native", "Booking, ordering and loyalty apps", "Admin panels and integrations", "App Store and Google Play publishing"],
    heroTitle: "Put a fast, intuitive experience in your customers’ hands.",
    heroText: "From first booking to repeat purchase, we build mobile applications that make your service easier to use and easier to return to.",
    builds: [
      { title: "Customer apps", text: "A clear home for your service, accounts and customer support.", icon: "Smartphone" },
      { title: "Booking apps", text: "Browse availability, book and manage upcoming appointments.", icon: "CalendarDays" },
      { title: "Ordering apps", text: "Help customers find, order and track the products they need.", icon: "ShoppingBag" },
      { title: "Loyalty apps", text: "Make points, rewards and repeat visits easy to understand.", icon: "BadgePercent" },
      { title: "Business integrations", text: "Connect your app to the systems your team already uses.", icon: "Workflow" },
      { title: "Store publishing", text: "Prepare and submit releases to the App Store and Google Play.", icon: "Send" }
    ],
    problems: [
      "Customers rely on clumsy mobile web pages",
      "Repeat bookings take too many steps",
      "Loyalty rewards are hard to track",
      "Your team handles too many manual requests",
      "Customers miss important updates",
      "App store publishing feels unfamiliar"
    ]
  },
  {
    slug: "software",
    title: "Custom Software & Business Systems",
    icon: "LayoutDashboard",
    visual: "dashboard",
    short: "Tailored platforms, dashboards and internal tools that replace spreadsheets and manual admin.",
    features: ["Custom web applications", "HR and compliance systems", "Management dashboards", "Workflow automation and reporting"],
    heroTitle: "Replace disconnected processes with software that fits your business.",
    heroText: "Bring information, people and everyday workflows into one clear system. We build custom software around how your business actually works, not a one-size-fits-all template.",
    builds: [
      { title: "Custom web applications", text: "Purpose-built tools for your customers or internal teams.", icon: "PanelsTopLeft" },
      { title: "HR & compliance systems", text: "Organise people records, processes and compliance tasks.", icon: "ShieldCheck" },
      { title: "Management platforms", text: "Bring daily operations, bookings and administration together.", icon: "LayoutDashboard" },
      { title: "Workflow automation", text: "Reduce repeated tasks and make handovers more consistent.", icon: "Workflow" },
      { title: "Data & reporting", text: "Make business information easier to review and act on.", icon: "BarChart3" },
      { title: "Integrations & APIs", text: "Connect the tools you already rely on so data flows automatically.", icon: "Plug" }
    ],
    problems: [
      "The same information is entered in several places",
      "Important records are difficult to find",
      "Approvals depend on email reminders",
      "Reports take too long to prepare",
      "Off-the-shelf tools do not match your workflow",
      "Teams cannot see the same up-to-date status"
    ]
  },
  {
    slug: "ecommerce",
    title: "E-commerce Solutions",
    icon: "ShoppingCart",
    visual: "shop",
    short: "Online stores with smooth checkout, secure payments and simple order management.",
    features: ["Custom online stores", "Secure payments and checkout", "Customer accounts and orders", "Stock and order management"],
    heroTitle: "Online stores that make buying simple and selling easier.",
    heroText: "We build fast, secure e-commerce experiences, from product discovery through checkout to order fulfilment, with the admin tools your team needs to run the shop day to day.",
    builds: [
      { title: "Online stores", text: "Product catalogues that are easy to browse on any device.", icon: "Store" },
      { title: "Checkout & payments", text: "A short, secure checkout with trusted payment providers.", icon: "CreditCard" },
      { title: "Customer accounts", text: "Order history, saved addresses and repeat purchases.", icon: "UserRound" },
      { title: "Order management", text: "Track orders, stock and fulfilment from one dashboard.", icon: "PackageCheck" },
      { title: "Delivery & collection", text: "Delivery zones, address lookup and click-and-collect options.", icon: "Truck" },
      { title: "Promotions", text: "Discount codes, offers and campaigns that are simple to run.", icon: "BadgePercent" }
    ],
    problems: [
      "Customers abandon the checkout",
      "Product pages are hard to browse on mobile",
      "Orders arrive across several channels",
      "Stock levels are tracked by hand",
      "Running offers takes developer time",
      "The current platform fees keep rising"
    ]
  },
  {
    slug: "cloud-hosting",
    title: "Cloud Hosting & Deployment",
    icon: "Cloud",
    visual: "cloud",
    short: "Reliable hosting, deployment pipelines, domains, email and monitoring, set up and looked after for you.",
    features: ["Cloud hosting on AWS and Render", "Automated deployments", "Domains, SSL and business email", "Backups, monitoring and support"],
    heroTitle: "Dependable hosting, so your website and apps stay fast and online.",
    heroText: "We set up, deploy and maintain your applications on modern cloud infrastructure, with security, backups and monitoring in place from day one.",
    builds: [
      { title: "Cloud hosting", text: "Right-sized hosting on proven providers such as AWS and Render.", icon: "Cloud" },
      { title: "Automated deployment", text: "Repeatable releases with version control and rollbacks.", icon: "GitBranch" },
      { title: "Domains & SSL", text: "Domain, DNS and HTTPS configured correctly from the start.", icon: "Lock" },
      { title: "Business email", text: "Professional email on your own domain, set up and tested.", icon: "Mail" },
      { title: "Backups & recovery", text: "Scheduled backups with a clear plan for restoring them.", icon: "DatabaseBackup" },
      { title: "Monitoring & support", text: "Uptime checks, updates and help when something needs attention.", icon: "Activity" }
    ],
    problems: [
      "The website goes down without warning",
      "Nobody is sure how releases are deployed",
      "Hosting costs are higher than they should be",
      "SSL certificates or domains expire",
      "There is no tested backup",
      "Email lands in spam folders"
    ]
  },
  {
    slug: "social-media",
    title: "Social Media Management",
    icon: "Megaphone",
    visual: "social",
    short: "Consistent, on-brand content and channel management across Instagram, TikTok, Facebook and LinkedIn.",
    features: ["Instagram, TikTok, Facebook and LinkedIn", "Content planning and creation", "Scheduling and community management", "Monthly reporting"],
    heroTitle: "A consistent social presence that customers want to follow.",
    heroText: "Build a recognisable voice on Instagram, TikTok, Facebook and LinkedIn, share useful content regularly and give customers a stronger reason to engage with your business.",
    builds: [
      { title: "Channel strategy", text: "Choose the right platforms, tone and content themes.", icon: "Compass" },
      { title: "Profile setup", text: "Clear, complete and consistent business profiles.", icon: "UserRound" },
      { title: "Content creation", text: "Captions and visuals that match your brand.", icon: "PenTool" },
      { title: "AI-assisted visuals", text: "Product and campaign visuals, always reviewed by a person.", icon: "Sparkles" },
      { title: "Post scheduling", text: "A manageable publishing calendar across every channel.", icon: "CalendarDays" },
      { title: "Monthly reporting", text: "Reach, engagement and clear next steps each month.", icon: "BarChart3" }
    ],
    problems: [
      "Posting only happens when there is time",
      "Your brand looks different on every channel",
      "Content ideas run out quickly",
      "Profiles are incomplete or out of date",
      "It is unclear which content performs",
      "Reporting does not guide next steps"
    ]
  }
];

export const getService = (slug) => services.find((service) => service.slug === slug);
