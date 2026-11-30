export const services = [
  {
    key: "websites",
    route: "/services/websites",
    title: "Websites",
    navTitle: "Websites",
    category: "Websites",
    type: "Website",
    mockup: "browser",
    description: "Business websites, landing pages, e-commerce, booking websites, customer portals and redesigns.",
    heroTitle: "Turn more of your website traffic into real business.",
    heroText: "Make your offer clear, build trust quickly and give every visitor an obvious next step. We design and engineer websites to support enquiries, bookings and sales.",
    problemTitle: "Is your website making it harder to win customers?",
    problemIntro: "Small usability and performance issues add friction at every step. We help uncover what is getting in the way and fix the highest-impact problems first.",
    problems: [
      "Visitors leave without enquiring",
      "Outdated design weakens trust",
      "Poor mobile experience",
      "Slow pages lose attention",
      "Your offer is hard to understand",
      "Calls to action are easy to miss",
      "No clear enquiry tracking",
      "Content is difficult to update",
      "Search visibility is limited",
      "Booking or checkout feels complicated"
    ],
    builds: [
      { id: "business-websites", title: "Business websites", text: "A credible, clear home for your business and services.", icon: "Globe2" },
      { id: "landing-pages", title: "Landing pages", text: "Focused pages for campaigns, offers and lead generation.", icon: "MousePointer2" },
      { id: "e-commerce", title: "E-commerce", text: "Product discovery, checkout and order flows for online sales.", icon: "ShoppingBag" },
      { id: "booking-websites", title: "Booking websites", text: "Simple appointment and reservation journeys for customers.", icon: "CalendarDays" },
      { id: "customer-portals", title: "Customer portals", text: "Secure self-service experiences for your customers and teams.", icon: "PanelsTopLeft" },
      { id: "website-redesign", title: "Website redesign", text: "A structured refresh of your message, design and performance.", icon: "RefreshCw" }
    ],
    journey: [
      ["Discover", "Understand your customers, goals and current site."],
      ["Review", "Identify barriers in the content and visitor journey."],
      ["Plan", "Agree pages, features, delivery stages and scope."],
      ["Design", "Create a distinctive visual system and clear user paths."],
      ["Build", "Develop responsive, accessible and maintainable pages."],
      ["Test", "Check forms, devices, speed and key journeys."],
      ["Launch", "Publish your site with analytics and tracking configured."],
      ["Support", "Keep content, integrations and security up to date."]
    ]
  },
  {
    key: "mobile-apps",
    route: "/services/mobile-apps",
    title: "Mobile apps",
    navTitle: "Mobile apps",
    category: "Mobile Apps",
    type: "Mobile app",
    mockup: "phone",
    description: "iOS and Android apps, loyalty products, booking and ordering apps, with App Store publishing support.",
    heroTitle: "Put a useful, intuitive experience in your customers’ hands.",
    heroText: "From first booking to repeat purchase, we build mobile applications that make your service easier to use and easier to return to.",
    problemTitle: "Are customers struggling to stay connected to your service?",
    problemIntro: "A confusing mobile journey can turn a convenient service into another task. We design and build around the moments that matter to your customers.",
    problems: [
      "Customers rely on clumsy mobile web pages",
      "Repeat bookings take too many steps",
      "Loyalty rewards are hard to track",
      "Orders and updates feel disconnected",
      "Your team handles too many manual requests",
      "The app experience differs across devices",
      "Customers miss important notifications",
      "Store publishing feels unfamiliar"
    ],
    builds: [
      { id: "customer-apps", title: "Customer apps", text: "A clear home for your service, account and customer support.", icon: "Smartphone" },
      { id: "booking-apps", title: "Booking apps", text: "Browse availability, book and manage upcoming appointments.", icon: "CalendarDays" },
      { id: "ordering-apps", title: "Ordering apps", text: "Help customers find, order and follow the products they need.", icon: "ShoppingBag" },
      { id: "loyalty-apps", title: "Loyalty apps", text: "Make points, rewards and repeat visits easy to understand.", icon: "BadgePercent" },
      { id: "business-integrations", title: "Business integrations", text: "Connect app journeys to the systems your team already uses.", icon: "Workflow" },
      { id: "store-publishing", title: "Store publishing", text: "Prepare and submit releases to the App Store and Google Play.", icon: "Send" }
    ],
    journey: [
      ["Discover", "Define users, business goals and the core app journey."],
      ["Prioritise", "Select the smallest useful first release."],
      ["Map", "Plan screens, navigation and system connections."],
      ["Design", "Prototype key interactions and visual details."],
      ["Develop", "Build the app and supporting services in stages."],
      ["Test", "Verify usability, devices, data and release readiness."],
      ["Publish", "Prepare store listings and guide the first release."],
      ["Improve", "Use feedback to plan support and future updates."]
    ]
  },
  {
    key: "social-media",
    route: "/services/social-media",
    title: "Social media",
    navTitle: "Social media",
    category: "Social Media",
    type: "Social media",
    mockup: "social",
    description: "Channel setup, content creation, scheduling and monthly reporting across Instagram, TikTok, Facebook and LinkedIn.",
    heroTitle: "Make your social presence consistent, clear and worth following.",
    heroText: "Create a recognisable voice, share useful content regularly and give customers a stronger reason to engage with your business.",
    problemTitle: "Is your business showing up consistently online?",
    problemIntro: "An inactive or inconsistent profile can leave customers unsure what you offer. We help turn scattered posts into a steady, considered presence.",
    problems: [
      "Posting happens only when there is time",
      "Your brand looks different on every channel",
      "Content ideas run out quickly",
      "Product updates are difficult to create",
      "Profiles are incomplete or out of date",
      "Engagement is hard to maintain",
      "Scheduling is manual and inconsistent",
      "It is unclear what content performs",
      "Offers are hard to discover",
      "Reporting does not guide next steps"
    ],
    builds: [
      { id: "channel-strategy", title: "Channel strategy", text: "Choose the right platforms, tone and content themes.", icon: "Compass" },
      { id: "profile-setup", title: "Profile setup", text: "Set up clear, complete and consistent business pages.", icon: "UserRound" },
      { id: "content-creation", title: "Content creation", text: "Plan captions and visuals that match your brand.", icon: "PenTool" },
      { id: "ai-assisted-visuals", title: "AI-assisted visuals", text: "Create product and campaign visuals with human review.", icon: "Sparkles" },
      { id: "post-scheduling", title: "Post scheduling", text: "Prepare and schedule a manageable publishing calendar.", icon: "CalendarDays" },
      { id: "monthly-reporting", title: "Monthly reporting", text: "Review reach, engagement and useful next steps.", icon: "BarChart3" }
    ],
    journey: [
      ["Listen", "Understand your business, customers and capacity."],
      ["Audit", "Review profiles, recent content and brand consistency."],
      ["Plan", "Set themes, formats, frequency and review points."],
      ["Create", "Prepare copy and visuals for approval."],
      ["Schedule", "Organise posts across the selected channels."],
      ["Engage", "Keep an eye on interactions and timely responses."],
      ["Measure", "Summarise activity and channel performance."],
      ["Refine", "Use what you learn to plan the next month."]
    ]
  },
  {
    key: "software",
    route: "/services/software",
    title: "Software & systems",
    navTitle: "Software",
    category: "Software",
    type: "Software",
    mockup: "software",
    description: "Custom web applications, HR and compliance systems, management platforms and cloud hosting.",
    heroTitle: "Replace disconnected processes with software that fits your business.",
    heroText: "Bring information, people and everyday workflows into a clearer system. We shape custom software around your operational needs—not a one-size-fits-all template.",
    problemTitle: "Are manual processes holding your team back?",
    problemIntro: "Spreadsheets, repeated data entry and disconnected tools create avoidable overhead. We help map the process and build a more dependable way to manage it.",
    problems: [
      "The same information is entered in several places",
      "Important records are difficult to find",
      "Approvals depend on email reminders",
      "Reports take too long to prepare",
      "Off-the-shelf tools do not match your workflow",
      "Compliance evidence is spread across files",
      "Teams cannot see the same up-to-date status",
      "Existing tools do not work well together"
    ],
    builds: [
      { id: "custom-web-applications", title: "Custom web applications", text: "Purpose-built tools for your customers or internal teams.", icon: "PanelsTopLeft" },
      { id: "hr-compliance-systems", title: "HR & compliance systems", text: "Organise people records, processes and compliance tasks.", icon: "ShieldCheck" },
      { id: "management-platforms", title: "Management platforms", text: "Bring daily operations, bookings and administration together.", icon: "LayoutDashboard" },
      { id: "workflow-automation", title: "Workflow automation", text: "Reduce repeat tasks and make handovers more consistent.", icon: "Workflow" },
      { id: "data-reporting", title: "Data & reporting", text: "Make business information easier to review and act on.", icon: "BarChart3" },
      { id: "cloud-hosting", title: "Cloud hosting", text: "Deploy and maintain applications on dependable infrastructure.", icon: "Cloud" }
    ],
    journey: [
      ["Understand", "Map the current process and its friction points."],
      ["Scope", "Agree goals, users, constraints and a first release."],
      ["Model", "Plan information, roles, permissions and workflows."],
      ["Prototype", "Validate the experience with realistic scenarios."],
      ["Build", "Develop the application in reviewable stages."],
      ["Verify", "Test access, data handling and core business journeys."],
      ["Deploy", "Set up hosting, monitoring and a controlled release."],
      ["Support", "Maintain the product and plan improvements."]
    ]
  }
];

export const serviceMenuGroups = [
  {
    title: "Websites",
    path: "/services/websites",
    links: [
      { label: "Business websites", path: "/services/websites#business-websites" },
      { label: "Landing pages", path: "/services/websites#landing-pages" },
      { label: "E-commerce", path: "/services/websites#e-commerce" },
      { label: "Booking websites", path: "/services/websites#booking-websites" },
      { label: "Customer portals", path: "/services/websites#customer-portals" },
      { label: "Website redesign", path: "/services/websites#website-redesign" }
    ]
  },
  {
    title: "Mobile apps",
    path: "/services/mobile-apps",
    links: [
      { label: "iOS & Android apps", path: "/services/mobile-apps#customer-apps" },
      { label: "Loyalty apps", path: "/services/mobile-apps#loyalty-apps" },
      { label: "Booking & ordering apps", path: "/services/mobile-apps#booking-apps" },
      { label: "App Store publishing", path: "/services/mobile-apps#store-publishing" }
    ]
  },
  {
    title: "Social media",
    path: "/services/social-media",
    links: [
      { label: "Instagram, TikTok, Facebook & LinkedIn", path: "/services/social-media#channel-strategy" },
      { label: "Content creation", path: "/services/social-media#content-creation" },
      { label: "Monthly reporting", path: "/services/social-media#monthly-reporting" }
    ]
  },
  {
    title: "Software",
    path: "/services/software",
    links: [
      { label: "Custom web applications", path: "/services/software#custom-web-applications" },
      { label: "HR & compliance systems", path: "/services/software#hr-compliance-systems" },
      { label: "Management systems", path: "/services/software#management-platforms" },
      { label: "Cloud hosting", path: "/services/software#cloud-hosting" }
    ]
  }
];
