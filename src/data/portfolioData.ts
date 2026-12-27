import { PersonalInfo, Project, Experience, GithubData } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Bernhardth Neo Videan",
  title: "Full-Stack Developer",
  tagline: "I build web, mobile, and AI-powered digital products.",
  shortBio:
    "Engineering thoughtful web applications, cross-platform mobile experiences, and autonomous AI systems with a deep focus on craftsmanship, performance, and user experience.",
  location: "Indonesia",
  timezone: "GMT+7 (WIB)",
  email: "neovideanx@gmail.com",
  availability: "Available for projects",
  socials: {
    github: "https://github.com/neovdn",
    linkedin: "https://www.linkedin.com/in/bernhardthneo/",
    instagram: "https://instagram.com/neovdn",
    email: "mailto:neovideanx@gmail.com",
  },
};

export const projects: Project[] = [
  {
    id: "appliedin",
    slug: "appliedin",
    number: "01",
    title: "AppliedIn",
    subtitle: "Job Application Tracker & Recruitment Funnel Analytics",
    tagline:
      "Modern web-based job application management platform and recruitment funnel analytics engine engineered with empathetic UX and localized hiring workflows.",
    summary:
      "A job application tracker for Indonesian jobseekers. Log every application, keep interview dates in one place, and see which stage you keep getting stuck at.",
    description:
      "A comprehensive job application tracking platform engineered for Indonesian jobseekers to organize, monitor, and analyze recruitment funnels in one place. Built with Laravel 12, Inertia.js v2, and React 18, featuring rapid application logging, duplicate submission detection, interview schedule management, and real-time recruitment funnel analytics powered by PostgreSQL.",
    category: "Full-Stack Web Application",
    year: "2026",
    technologies: [
      "Laravel 12.x",
      "React 18",
      "Inertia.js v2",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Pest PHP",
      "Recharts",
    ],
    liveUrl: "https://www.appliedin.web.id/",
    githubUrl: undefined,
    coverImage: "/image/appliedin1.webp",
    images: [
      "/image/appliedin1.webp",
      "/image/appliedin2.webp",
      "/image/appliedin3.webp",
    ],
    featured: true,
    scene: "tilt",
    tint: "#D5E4F3",
    caseStudy: {
      problem:
        "Jobseekers in Indonesia apply through JobStreet, LinkedIn, Glints, Kalibrr, email, and company portals, often all in the same week. Interview links get lost, the same opening gets a second application, and it's hard to see which stage keeps going wrong. Spreadsheets are awkward on a phone, and international trackers don't handle WIB, WITA, WIT, or Rupiah.",
      solution:
        "Logging an application takes three fields: company, role, and date. Salary range, work arrangement, and HR contact are optional. AppliedIn warns about duplicates, keeps every interview next to its meeting link, and charts how far applications get before they stop.",
      myRole:
        "I built all of it: the PostgreSQL schema, the Laravel services, the React interface, Google sign-in, and the tests.",
      technologies: [
        {
          category: "Backend & Monolith Architecture",
          items: [
            "Laravel 12.x",
            "PHP 8.2+",
            "Inertia.js v2.0 (Modern Monolith)",
            "ApplicationStatsService & Action Classes",
            "PHP Backed Enums (ApplicationStatus, JobType, ScheduleMode)",
          ],
        },
        {
          category: "Frontend & Reactive UI",
          items: [
            "React 18",
            "TypeScript 5.x",
            "Tailwind CSS",
            "Headless UI & Lucide Icons",
            "Framer Motion, Canvas Confetti & DotLottie",
            "Recharts Data Visualization",
          ],
        },
        {
          category: "Database & Cloud Infrastructure",
          items: [
            "Neon Serverless PostgreSQL",
            "Eloquent ORM & Migrations",
            "FrankenPHP (Caddy + PHP 8.2 Alpine)",
            "Vercel Serverless / Docker Containers",
          ],
        },
        {
          category: "Security & Testing",
          items: [
            "Pest PHP 3 (53 Feature & Unit Tests, 100% Pass Rate)",
            "Laravel Breeze & Google Socialite OAuth",
            "Eloquent Authorization Policies (Per-User Data Isolation)",
          ],
        },
      ],
      architecture: {
        summary:
          "Laravel and React live in one codebase, joined by Inertia. The funnel math sits in its own service, separate from the pages that show it.",
        components: [
          {
            layer: "Interface",
            name: "React 18 and Inertia.js v2",
            description:
              "Pages change without a full reload. Search, filters, and the add form respond right away.",
          },
          {
            layer: "Logic",
            name: "ApplicationStatsService",
            description:
              "Works out funnel progress, drop-off per stage, which job board performs best, and 12-month trends.",
          },
          {
            layer: "Status",
            name: "PHP enums with a rank",
            description:
              "Ten statuses from applied to accepted or ghosted. Each has a rank, so skipping a stage doesn't break the numbers.",
          },
          {
            layer: "Data",
            name: "Neon PostgreSQL and Eloquent policies",
            description:
              "Every query is limited to the signed-in user.",
          },
        ],
      },
      keyFeatures: [
        {
          title: "Quick logging with a duplicate warning",
          description: "Company and role are enough to save. You get a warning if you've applied to that company before.",
        },
        {
          title: "Interview schedule",
          description: "Tests and interviews in one list, with a button that opens Google Meet, Zoom, or Teams, or the address if it's on site.",
        },
        {
          title: "Funnel chart",
          description: "Shows how many applications reach each stage, from applied to offer, and where they go quiet.",
        },
        {
          title: "Job board comparison",
          description: "Which portal actually leads to interviews, plus activity over the last 12 months.",
        },
        {
          title: "Status history",
          description: "A timeline with dates and notes for every step of an application.",
        },
        {
          title: "Made for Indonesia",
          description: "WIB, WITA, and WIT time zones, Rupiah, and local job boards.",
        },
      ],
      technicalDecisions: [
        {
          decision: "Why one codebase instead of a separate API",
          reason:
            "Inertia lets Laravel controllers feed React pages directly. There is no API to version and no types to keep in sync by hand.",
        },
        {
          decision: "Why statuses have a rank",
          reason:
            "People often jump from applied straight to interview. With a rank, the chart knows the earlier stages were passed without anyone filling them in.",
        },
        {
          decision: "Why Neon",
          reason:
            "It is regular PostgreSQL that scales down to nothing when idle, and Laravel connects with its standard driver.",
        },
        {
          decision: "What the 53 tests cover",
          reason:
            "That users can't see each other's data, that the funnel math is right, and that a status can only move in valid ways.",
        },
      ],
      outcome: "AppliedIn is live at appliedin.web.id, with 53 automated tests passing.",
    },
  },
  {
    id: "enterprise-pos",
    slug: "pos-laravel",
    number: "02",
    title: "Enterprise Multi-Branch POS",
    subtitle: "High-Concurrency Retail Engine & Inventory Control",
    tagline:
      "Enterprise-grade multi-branch POS and inventory control system engineered with pessimistic row locking, strict multi-tenant query scoping, and reactive Notion-style aesthetics.",
    summary:
      "Point of sale and stock control for shops with several branches. Rows are locked during checkout, so two cashiers can't sell the same last item.",
    description:
      "An enterprise-scale Point of Sale (POS) and Multi-Branch Inventory Control system built with a structured modular monolith. Engineered to guarantee financial transaction integrity and prevent inventory overselling during concurrent cashier operations using InnoDB pessimistic row locking, atomic inter-branch stock transfers, and automated physical cash float reconciliations.",
    category: "Full-Stack & Concurrency Systems",
    year: "2026",
    technologies: [
      "Laravel 12.x",
      "PHP 8.2+",
      "Livewire 3",
      "Alpine.js",
      "MySQL / InnoDB",
      "Tailwind CSS",
      "Pest PHP",
    ],
    liveUrl: undefined,
    githubUrl: "https://github.com/neovdn/POS_Laravel",
    coverImage: "/image/pos1.webp",
    images: ["/image/pos1.webp", "/image/pos2.webp", "/image/pos3.webp"],
    featured: true,
    scene: "fan",
    tint: "#EADFCB",
    caseStudy: {
      problem:
        "When two cashiers sell the last item at the same moment, a naive system lets both sales through and stock goes negative. Shops with several branches also lose track of transfers between stores, and cash goes missing between shifts with no record of when.",
      solution:
        "Checkout locks the stock row in the database until the sale is saved, so the second cashier waits a moment and sees the real number. Each branch only sees its own data, every shift starts and ends with a cash count, and transfers move stock only after a manager approves.",
      myRole:
        "I designed the database, the locking, the service layer, the interface, and the tests.",
      technologies: [
        {
          category: "Backend & Architecture",
          items: [
            "Laravel 12.x",
            "PHP 8.2+",
            "Domain Service Layer (CheckoutService, ShiftService, InventoryService)",
            "Modular Monolith Pattern",
          ],
        },
        {
          category: "Database & Concurrency",
          items: [
            "MySQL 8.0+ / MariaDB",
            "InnoDB Storage Engine",
            "Pessimistic Locking (lockForUpdate)",
            "Atomic DB::transaction()",
            "Multi-Tenant Query Scoping",
          ],
        },
        {
          category: "Frontend & Reactive UI",
          items: [
            "Laravel Livewire 3",
            "Alpine.js",
            "Tailwind CSS (Custom Notion Tokens)",
            "Vite 7.x",
          ],
        },
        {
          category: "Security & Testing",
          items: [
            "Laravel Breeze",
            "spatie/laravel-permission (RBAC: Superadmin, Branch Manager, Cashier)",
            "Pest PHP (39 Unit & Feature Scenarios, 100% Pass Rate)",
          ],
        },
      ],
      architecture: {
        summary:
          "Business rules live in services, apart from the pages. Anything that touches money or stock runs inside one database transaction.",
        components: [
          {
            layer: "Interface",
            name: "Livewire 3 and Alpine.js",
            description:
              "The cashier screen handles barcode scans, the cart, and totals without a page reload.",
          },
          {
            layer: "Logic",
            name: "Checkout, shift, and inventory services",
            description:
              "Check the cart, reconcile the cash drawer, and move transfers through approval.",
          },
          {
            layer: "Locking",
            name: "InnoDB row locks",
            description:
              "lockForUpdate holds the stock row during checkout, so sales of the same item happen one after another.",
          },
          {
            layer: "Access",
            name: "Branch scoping and roles",
            description:
              "Superadmin, branch manager, and cashier each see only what they should.",
          },
        ],
      },
      keyFeatures: [
        {
          title: "Checkout that can't oversell",
          description: "Stock is locked while a sale is being saved.",
        },
        {
          title: "Separate branches",
          description: "Staff only see stock, sales, and registers from their own branch.",
        },
        {
          title: "Cash drawer check",
          description: "Opening float, closing count, and the difference are recorded for every shift.",
        },
        {
          title: "Stock transfers",
          description: "Stock leaves one branch and arrives at another only when someone confirms receiving it.",
        },
        {
          title: "Profit report",
          description: "Cost of goods, revenue, and margin by category and branch.",
        },
        {
          title: "Calm interface",
          description: "Laid out like a Notion workspace, with soft color labels.",
        },
      ],
      technicalDecisions: [
        {
          decision: "Why lock rows up front",
          reason:
            "At a register the answer has to be certain. Optimistic locking would let the sale fail at the end and make the cashier start over.",
        },
        {
          decision: "Why Livewire instead of a separate frontend",
          reason:
            "Scanning and cart updates still feel instant, and Laravel keeps handling validation and sign-in.",
        },
        {
          decision: "Why a service layer",
          reason:
            "Checkout, stock, and shift rules can be tested without opening a page.",
        },
        {
          decision: "What the 39 tests cover",
          reason:
            "Branch boundaries, transactions, cash reconciliation, and two sales racing for the same item.",
        },
      ],
      outcome: "The system runs end to end, and all 39 test scenarios pass, including simultaneous checkouts.",
    },
  },
  {
    id: "roommaster",
    slug: "roommaster",
    number: "03",
    title: "RoomMaster",
    subtitle: "Agentic AI × Hotel Management",
    tagline:
      "Autonomous AI co-pilot for real-time hospitality operations, booking orchestration, and guest workflow automation.",
    summary:
      "Hotel management with an AI agent on the side. Front-desk staff can ask it to check rooms or handle a booking in plain language.",
    description:
      "A next-generation hospitality management platform that combines property management (PMS) with an autonomous Agentic AI co-pilot. Built to assist front-desk staff in managing reservations, resolving guest requests, and querying live inventory through natural language tool-calling.",
    category: "Full-Stack & Autonomous AI",
    year: "2026",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "LangChain",
      "OpenAI GPT-4",
      "Tailwind CSS",
      "ReAct Pattern",
    ],
    liveUrl: "https://roommaster.vercel.app",
    githubUrl: "https://github.com/neovdn/RoomMasterb-1",
    coverImage: "/image/roommaster.webp",
    featured: true,
    scene: "open",
    tint: "#CFE6DC",
    caseStudy: {
      problem:
        "Front-desk staff click through layers of menus to check a room, move a booking, or note a guest's request. A simple change like a late check-out means comparing rates, availability, and payment by hand, while the guest waits.",
      solution:
        "RoomMaster is a hotel dashboard with an AI agent beside it. Staff type what they need in plain language. The agent picks the right tool, checks the live data, and asks for confirmation before it changes a booking or a bill.",
      myRole:
        "I led the build: architecture, the Supabase schema and its access rules, the agent's tools, the dashboard, and the paper presentation.",
      technologies: [
        {
          category: "Frontend & UI",
          items: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide Icons"],
        },
        {
          category: "Backend & Storage",
          items: ["Supabase", "PostgreSQL", "Database Functions & Triggers", "Row-Level Security (RLS)"],
        },
        {
          category: "AI & Orchestration",
          items: ["LangChain", "OpenAI GPT-4 Turbo", "ReAct Pattern", "Structured Tool Calling", "JSON Schema Validation"],
        },
      ],
      architecture: {
        summary:
          "The agent never writes to the database on its own. It can only call a fixed set of tools, and each tool follows the access rules of the person signed in.",
        components: [
          {
            layer: "Interface",
            name: "Next.js dashboard",
            description:
              "Room grid, booking timeline, and the chat drawer.",
          },
          {
            layer: "Agent",
            name: "LangChain with the ReAct pattern",
            description:
              "Breaks a request into steps, picks a tool, and checks the result.",
          },
          {
            layer: "Tools",
            name: "Typed functions",
            description:
              "Check availability, change a reservation, calculate a rate difference, and send housekeeping.",
          },
          {
            layer: "Data",
            name: "Supabase and PostgreSQL",
            description:
              "Transactions, constraints, and row-level security.",
          },
        ],
      },
      agenticWorkflow: {
        title: "What happens after someone types a request",
        description: "Example: move a guest to room 302 and apply a 10% loyalty discount.",
        steps: [
          {
            label: "Read the request",
            detail: "The agent gets the message along with the current property and staff session.",
          },
          {
            label: "Pick the tools",
            detail: "It looks up the guest, checks that the room is free, and works out the new price.",
          },
          {
            label: "Ask first",
            detail: "If the change affects a booking or a bill, it shows exactly what will change and waits for a yes.",
          },
          {
            label: "Save and refresh",
            detail: "The change is saved in one transaction, and the room grid updates for everyone.",
          },
        ],
      },
      keyFeatures: [
        {
          title: "AI agent for the front desk",
          description: "Handles requests that take several steps, in plain language.",
        },
        {
          title: "Live room grid",
          description: "Occupancy, housekeeping status, and held rooms at a glance.",
        },
        {
          title: "Guest profiles",
          description: "Preferences, past stays, and loyalty perks.",
        },
        {
          title: "Activity log",
          description: "Every action the agent takes is recorded with its input and result.",
        },
      ],
      technicalDecisions: [
        {
          decision: "Why tool calling instead of free-form prompts",
          reason:
            "The model returns structured data for a known function. It can't invent its own SQL.",
        },
        {
          decision: "Why row-level security",
          reason:
            "The database itself blocks access to another hotel's data, even if the app has a bug.",
        },
        {
          decision: "Why update the screen first",
          reason:
            "Staff see the change right away while the database finishes in the background.",
        },
      ],
      researchOrConference: {
        title: "Agentic AI co-pilots in hotel operations",
        venue: "Presented at an academic conference, 2026",
        summary: "How a ReAct agent can work safely with a transactional database.",
      },
      outcome: "In simulated check-ins and rebookings, front-desk tasks took 65% less time.",
    },
  },
  {
    id: "mutiara-bangsa",
    slug: "mutiara-bangsa",
    number: "04",
    title: "Mutiara Bangsa",
    subtitle: "AI-Powered E-Commerce & Retail Forecasting",
    tagline:
      "Modern retail storefront with integrated demand forecasting and automated inventory reordering intelligence.",
    summary:
      "An online store that forecasts demand and suggests what to restock.",
    description:
      "A comprehensive digital commerce platform designed for regional retail distribution. Features a responsive customer storefront paired with an intelligent merchant analytics dashboard that forecasts inventory demand based on historical sales velocity and seasonal patterns.",
    category: "Full-Stack & Predictive Systems",
    year: "2025",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Predictive Analytics",
    ],
    liveUrl: "https://mutiarabangsa.vercel.app",
    githubUrl: "https://github.com/neovdn/mutiarabangsa",
    coverImage: "/image/mutiarabangsa.webp",
    featured: true,
    tint: "#E9D9EC",
    caseStudy: {
      problem:
        "Regional shops run out of the items that sell fastest and tie up money in the ones that don't. Most small inventory systems only show today's stock, not what is about to run out.",
      solution:
        "One app with two sides. Customers get a store with search and a cart. The owner gets a dashboard that estimates when each item will run out and suggests what to reorder.",
      myRole:
        "I built the store, the dashboard, the database for products and orders, and the forecasting.",
      technologies: [
        {
          category: "Frontend",
          items: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Lucide Icons"],
        },
        {
          category: "Backend & Database",
          items: ["Supabase", "PostgreSQL", "Stored Procedures", "Edge Functions"],
        },
        {
          category: "Analytics",
          items: ["Moving Average Forecasting", "Sales Velocity Aggregation", "CSV/PDF Reporting"],
        },
      ],
      keyFeatures: [
        {
          title: "Stock forecast",
          description: "Estimates the days left for each item from recent sales and supplier lead time.",
        },
        {
          title: "Online store",
          description: "Built for phones first, with categories and instant search.",
        },
        {
          title: "Reorder suggestions",
          description: "Creates a draft purchase order when stock drops below the limit.",
        },
        {
          title: "Order tracking",
          description: "Follows an order from payment to dispatch.",
        },
      ],
      technicalDecisions: [
        {
          decision: "Why render the catalog on the server",
          reason:
            "Products show up in search engines and load quickly on slow connections.",
        },
        {
          decision: "Why precompute the sales reports",
          reason:
            "Heavy calculations run on a schedule, so they never slow down a customer's checkout.",
        },
      ],
      outcome: "Deployed for retail testing. The owner no longer calculates stock in a spreadsheet.",
    },
  },
  {
    id: "migaskita",
    slug: "migaskita",
    number: "05",
    title: "MigasKita",
    subtitle: "Enterprise Mobile HR & Geofencing Attendance",
    tagline:
      "Cross-platform mobile attendance and workforce verification with selfie validation and high-precision geofencing.",
    summary:
      "Attendance app with location checks and selfie check-in, built in Flutter.",
    description:
      "A cross-platform mobile application engineered for field personnel and corporate employees in the energy sector. Implements strict location geofencing, camera-based selfie check-in, and leave management workflows.",
    category: "Mobile Application (Flutter)",
    year: "2024 - 2025",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "Cloud Firestore",
      "Google Maps API",
      "Camera Biometrics",
    ],
    liveUrl: undefined,
    githubUrl: "https://github.com/neovdn/migaskita",
    coverImage: "/image/migaskita.webp",
    images: ["/image/migaskita.webp", "/image/migaskita_phone.webp"],
    featured: true,
    tint: "#D3DDF5",
    caseStudy: {
      problem:
        "Fingerprint scanners only work at the office, but field staff move between sites. Paper sign-ins and simple apps are easy to cheat with a fake GPS location or a friend checking in for you.",
      solution:
        "A Flutter app that only allows check-in inside the assigned area, asks for a live selfie, and detects fake location apps. It keeps working offline and syncs once there's a signal.",
      myRole:
        "I built the Flutter app, the location and camera features, the fake GPS detection, and the Firebase security rules.",
      technologies: [
        {
          category: "Mobile Development",
          items: ["Flutter", "Dart", "Provider / BLoC State Management", "Camera Plugin"],
        },
        {
          category: "Backend & Cloud",
          items: ["Firebase Auth", "Cloud Firestore", "Firebase Cloud Functions", "Firebase Storage"],
        },
        {
          category: "Location & Security",
          items: ["Google Maps Platform", "Geolocator", "Anti-Mock Location Detection"],
        },
      ],
      keyFeatures: [
        {
          title: "Check-in by location",
          description: "The button only works inside the assigned work area.",
        },
        {
          title: "Selfie check",
          description: "A live front-camera photo, stamped with time and place.",
        },
        {
          title: "Fake GPS detection",
          description: "Spots mock location apps and rooted phones.",
        },
        {
          title: "Leave requests",
          description: "Staff submit a request and follow its approval in the app.",
        },
      ],
      technicalDecisions: [
        {
          decision: "Why Flutter",
          reason:
            "One codebase covers both the Android and iOS phones that staff already use.",
        },
        {
          decision: "Why Firestore offline mode",
          reason:
            "Remote sites lose signal. Check-ins are stored on the phone and sent later.",
        },
      ],
      outcome: "Managers get verified daily attendance, without anyone checking in on behalf of someone else.",
    },
  },
  {
    id: "chandra-kirana-indonesia",
    slug: "chandra-kirana-indonesia",
    number: "06",
    title: "CV Chandra Kirana Indonesia",
    subtitle: "Corporate Profile & Industrial Services",
    tagline:
      "Official corporate website and industrial service catalog developed as a client production solution via CodeVela.",
    summary:
      "Company website for an industrial services and construction contractor.",
    description:
      "A high-performance corporate web platform engineered for CV Chandra Kirana Indonesia, developed under CodeVela with Bernhardth Neo Videan as the developer. Features modern responsive typography, comprehensive industrial services overview, and seamless client inquiry channels.",
    category: "Web Engineering & Corporate Profile",
    year: "2025",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    liveUrl: "https://www.chandrakiranaindonesia.com/",
    githubUrl: undefined,
    coverImage: "/image/cki.webp",
    featured: true,
    tint: "#D9E3CF",
    caseStudy: {
      problem:
        "The company had no website that explained its services, specifications, and certifications to the businesses it wanted to work with.",
      solution:
        "A fast company website with a service catalog, a clear profile, and direct WhatsApp and email contact for new business.",
      myRole:
        "I handled design, development, SEO, and deployment, working through Codevela.",
      technologies: [
        {
          category: "Frontend & UI",
          items: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide Icons"],
        },
        {
          category: "Deployment & Optimization",
          items: ["Vercel Edge Network", "OpenGraph Metadata", "Semantic HTML5", "Responsive Web Design"],
        },
      ],
      keyFeatures: [
        {
          title: "Service catalog",
          description: "Services grouped by type, with the technical details buyers look for.",
        },
        {
          title: "Works on any screen",
          description: "Laid out for phones, tablets, and desktops.",
        },
        {
          title: "Direct contact",
          description: "WhatsApp and email links for business inquiries.",
        },
        {
          title: "Found by search engines",
          description: "Static pages with proper metadata.",
        },
      ],
      technicalDecisions: [
        {
          decision: "Why static pages",
          reason:
            "The content rarely changes, so every page is built once and served right away.",
        },
        {
          decision: "Why a custom palette",
          reason:
            "The site uses the company's own colors, so it matches their other material.",
        },
      ],
      outcome: "Live at chandrakiranaindonesia.com, where new clients can reach the company directly.",
    },
  },
];

export const experiences: Experience[] = [
  {
    id: "codevela",
    projectSlug: "chandra-kirana-indonesia",
    period: "03/2026 – Present",
    company: "Codevela",
    role: "Founder & Full-Stack Developer",
    location: "Indonesia",
    employmentType: "Freelance",
    logo: "/image/codevela.webp",
    description:
      "Founded and managed Codevela, a freelance software development service specializing in web and mobile applications.",
    highlights: [
      "Founded and managed Codevela, a freelance software development service specializing in web and mobile applications.",
      "Delivered multiple client projects, including company profile websites, React Native applications, and custom software solutions.",
    ],
    technologies: ["Next.js", "React Native", "TypeScript", "Tailwind CSS", "Mobile & Web Apps"],
  },
  {
    id: "gresikmigas",
    period: "05/2025 – 06/2025",
    company: "PT Gresik Migas",
    role: "Mobile App Developer",
    location: "Gresik, Indonesia",
    employmentType: "Internship",
    logo: "/image/gresikmigas.webp",
    logoFill: true,
    tint: "#D3DDF5",
    description:
      "Developed a Human Resource Management System (HRMS) mobile application using Flutter and Firebase.",
    highlights: [
      "Developed a Human Resource Management System (HRMS) mobile application using Flutter and Firebase.",
      "Built features such as authentication, location-based attendance with selfie verification, attendance tracking, role-based dashboards, and announcement management.",
      "Integrated Firebase services. Improved usability through testing and presented the final solution to stakeholders.",
    ],
    technologies: ["Flutter", "Firebase", "Dart", "HRMS", "Geofencing", "Biometric Auth"],
  },
  {
    id: "btpn",
    period: "10/2022",
    company: "BTPN Syariah",
    role: "Full-Stack Developer",
    location: "Indonesia",
    employmentType: "Internship",
    logo: "/image/btpn.webp",
    tint: "#F6DEC4",
    description:
      "Contributed to the development of various internal systems using Vue.js, Java, Go, SQL, and Git.",
    highlights: [
      "Contributed to the development of various internal systems using Vue.js, Java, Go, SQL, and Git.",
      "Gained hands-on experience with microservices architecture and developed a strong understanding of the professional software development lifecycle.",
    ],
    technologies: ["Vue.js", "Java", "Go", "SQL", "Git", "Microservices"],
  },
  {
    id: "ptsisi",
    period: "07/2021 – 12/2021",
    company: "PT Sinergi Informatika Semen Indonesia",
    role: "Full-Stack Developer",
    location: "Indonesia",
    employmentType: "Internship",
    logo: "/image/ptsisi.webp",
    tint: "#CBE6EA",
    description:
      "Developed a responsive company landing page using Bootstrap and Vue.js.",
    highlights: [
      "Developed a responsive company landing page using Bootstrap and Vue.js.",
      "Designed business process flowcharts for distribution and sales, and created intuitive UI/UX prototypes in Figma.",
      "Managed and maintained product distribution data using spreadsheets.",
      "Enhanced technical proficiency with developer tools including CLI, Git, and Vue routing.",
    ],
    technologies: ["Vue.js", "Bootstrap", "Figma", "Git", "CLI", "UI/UX Prototyping"],
  },
];

export const githubData: GithubData = {
  username: "neovdn",
  profileUrl: "https://github.com/neovdn",
  totalContributions: 0,
  // Repo pilihan di luar project yang sudah tampil. Bahasa dan tanggal diperbarui dari GitHub.
  featuredRepos: [
    {
      name: "loneventure",
      description:
        "Solo Dungeons & Dragons campaigns in the browser, with an AI dungeon master that runs the story.",
      language: "TypeScript",
      url: "https://github.com/neovdn/loneventure",
    },
    {
      name: "petdect",
      description:
        "Cashier system for a waste bank, connected to a digital scale and a camera that detects the type of waste.",
      language: "Blade",
      url: "https://github.com/neovdn/petdect",
    },
    {
      name: "machine-to-win",
      description:
        "Reads gold price candles from MetaTrader 5 and applies fixed rules to answer buy, sell, or wait.",
      language: "Python",
      url: "https://github.com/neovdn/machine-to-win",
    },
  ],
  contributionCalendar: {
    totalContributions: 0,
    weeks: [],
  },
};
