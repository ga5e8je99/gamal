// Centralized Site Data & Storage Management
// Allows live management via Admin Dashboard with instant reflection on the website.

export const INITIAL_PROFILE = {
  name: "Gamal Ahmed",
  roleTitle: "Full-Stack Web Developer",
  subtitle: "Full-Stack Web Developer",
  shortBio:
    "I'm passionate about modern web technologies and creating fast, seamless, and scalable web applications for a superior user experience.",
  fullBio: [
    "Hello! I'm Gamal Ahmed, a dedicated Full Stack Developer with over 3 years of experience in building modern, scalable, and user-friendly web applications.",
    "I started my journey with front-end development, mastering HTML, CSS, JavaScript, and React. With time, I expanded my expertise to back-end technologies such as Node.js, Express.js, and MongoDB, which enabled me to build complete, end-to-end solutions that deliver real value to users.",
    "I'm passionate about writing clean, maintainable code and crafting seamless digital experiences. My goal is to develop applications that are fast, secure, easy to use, and optimized for performance."
  ],
  yearsExperience: "3+",
  projectsCompleted: "20+",
  clientsSatisfied: "100%",
  email: "gamal.ahmed.dev@gmail.com",
  phone: "+20 128 564 5073",
  whatsapp: "+201285645073",
  location: "Cairo, Egypt",
  avatarImage: "/gamalImage.webp",
  profileImage: "/profile.webp",
  resumeUrl: "/Gamal_Ahmed_SE.pdf",
  socials: {
    linkedin: "https://linkedin.com/in/gamal-ahmed--",
    github: "https://github.com/ga5e8je99",
    x: "https://x.com/gamalahmed",
    instagram: "https://instagram.com"
  }
};

export const INITIAL_PROJECTS = [
  {
    id: "proj-0",
    slug: "masar-erp",
    aliases: ["masar-erp-system", "erp-system", "masar"],
    title: "Masar ERP – Enterprise Resource Planning & Financial Platform",
    tagline: "Production Multi-Tenant ERP System with Real-Time Accounting, Inventory Control, Sales, HR & Executive Analytics",
    description:
      "Comprehensive full-stack enterprise ERP system featuring double-entry accounting, real-time inventory management, complete sales & purchasing lifecycles, HR payroll, and real-time executive dashboard analytics.",
    overview:
      "Masar ERP (مسار) is a high-performance, production-grade Enterprise Resource Planning system engineered with Next.js 15 App Router, TypeScript, Prisma ORM, PostgreSQL, and Auth.js v5. Built to meet rigorous accounting standards, it unifies double-entry bookkeeping, warehouse inventory tracking with optimistic locking and concurrency protection, multi-currency invoicing, vendor management, HR payroll calculation, and bilingual RTL/LTR reporting with interactive data visualizations.",
    problem:
      "SMEs and enterprise distributors struggle with fragmented spreadsheets, siloed sales and inventory systems, and race conditions during high-volume order fulfillment that lead to negative stock, unaligned financial ledgers, and compliance risks.",
    solution:
      "Architected a unified, transactional multi-tenant ERP platform with ACID-compliant database operations, row-level concurrency locking for stock deductions, automated double-entry journal posting, granular role-based access control (RBAC), and bilingual Arabic/English dashboards with real-time financial telemetry.",
    role:
      "Lead Full-Stack Architect & Engineer. Designed database schemas and transactional flows with Prisma and PostgreSQL, implemented Auth.js v5 with session hardening and persistent rate limiting, developed bilingual RTL/LTR interface with Next.js 15 and Tailwind CSS, and optimized interactive analytics charts with Recharts.",
    impact:
      "Engineered for sub-100ms API response times, 100% data consistency across concurrent stock operations, automated double-entry reconciliations, and seamless Vercel production deployment with automated database migrations.",
    duration: "8 Weeks",
    client: "Enterprise / Commercial Distribution",
    image: "/projectImage/masar-erp.webp",
    technologies: ["Next.js 15", "TypeScript", "Prisma ORM", "PostgreSQL", "Auth.js v5", "Tailwind CSS", "next-intl", "Recharts"],
    features: [
      {
        title: "Double-Entry Financial Accounting & General Ledger",
        desc: "Automated journal entries, multi-currency chart of accounts, balance sheets, cash flow statements, and real-time tax calculation."
      },
      {
        title: "Real-Time Inventory & Concurrency Protection",
        desc: "Multi-warehouse stock tracking with row-level locks (SELECT FOR UPDATE) to eliminate race conditions and prevent negative stock."
      },
      {
        title: "Sales, Quotations & Purchasing Lifecycle",
        desc: "End-to-end order processing from RFQ and quotations to delivered invoices, vendor payables, and customer receivables."
      },
      {
        title: "Executive Analytics & Bilingual RTL/LTR UI",
        desc: "Interactive financial telemetry dashboards, cash flow charts, top product revenue trends, and complete Arabic/English localization."
      }
    ],
    liveLink: "https://erp-system-one-alpha.vercel.app/",
    githubLink: "https://github.com/ga5e8je99/erp-system.git",
    featured: true,
    category: "Full-Stack / ERP"
  },
  {
    id: "proj-1",
    slug: "sky-3d-weather",
    aliases: ["3d-ecommerce-platform", "sky-weather-app"],
    title: "Sky – 3D Interactive Weather Application",
    tagline: "Real-Time 3D Weather Globe with Interactive Spatial Visualizations & Global Atmospheric Data",
    description:
      "Interactive 3D weather globe application visualizing real-time global weather conditions, forecasts, and atmospheric metrics with smooth WebGL animations.",
    overview:
      "Sky is an immersive 3D weather visualization platform built with React, Three.js / WebGL globe rendering, and real-time OpenWeather / atmospheric APIs. It enables users to explore global climate data on an interactive 3D globe, view city-specific hourly and 7-day forecasts, atmospheric pressure, wind velocity, humidity, and UV levels with fluid camera transitions and responsive controls.",
    problem:
      "Traditional weather websites display flat tables and static maps that lack spatial intuition, making it hard to visualize global weather patterns and real-time regional climate dynamics.",
    solution:
      "Engineered an interactive 3D WebGL globe utilizing Three.js and high-performance coordinate mapping (latitude/longitude to 3D sphere vectors), real-time weather API integration, dynamic daylight/night shading, and an ultra-responsive glassmorphism interface.",
    role:
      "Lead Frontend & 3D Web Developer. Implemented the 3D globe scene, sphere coordinate raycasting for location selection, OpenWeather API data fetching pipeline, responsive UI layout, and smooth camera tween animations.",
    impact:
      "Delivered silky-smooth 60 FPS globe rendering across desktop and mobile devices, with instant geolocation lookup and comprehensive multi-metric weather telemetry.",
    duration: "5 Weeks",
    client: "Personal / Open Source",
    image: "/projectImage/sky.webp",
    technologies: ["React 19", "React Three Fiber", "Three.js", "react-globe.gl", "Material UI", "Framer Motion", "Vite", "OpenWeather API"],
    features: [
      {
        title: "Interactive 3D Globe Navigation",
        desc: "Orbit, pan, and zoom freely with intuitive touch and mouse gestures, featuring real-time day/night terminator lighting."
      },
      {
        title: "Real-Time Global Weather Metrics",
        desc: "Instant temperature, feels-like, humidity, wind direction & speed, visibility, and UV index tracking for any global coordinate."
      },
      {
        title: "Predictive 7-Day & Hourly Forecasts",
        desc: "Granular meteorological trend cards and interactive graphs for upcoming weather conditions."
      },
      {
        title: "City Search & Geolocation",
        desc: "Instant search autocomplete with coordinates raycasting directly to the 3D globe location marker."
      }
    ],
    liveLink: "https://sky-five-sage.vercel.app/",
    githubLink: "https://github.com/ga5e8je99/sky.git",
    featured: true,
    category: "Frontend / 3D"
  },
  {
    id: "proj-2",
    slug: "pizzahouse-delivery",
    aliases: ["pizza-delivery-app", "pizza-lab"],
    title: "PizzaHouse – Online Food Ordering & Delivery App",
    tagline: "Fast, Modern Stone-Baked Pizza Ordering System with Real-Time Cart & Customization",
    description:
      "Modern, responsive food ordering application featuring stone-baked pizzas, interactive customization, fast delivery dispatch, and seamless cart state management.",
    overview:
      "PizzaHouse (بيتزا هاوس الساخنة) is a high-performance food ordering and delivery web application designed to offer customers a frictionless ordering journey. It showcases artisan stone-baked pizzas, sides, and beverages with dynamic topping customization, real-time pricing calculation, localized Arabic/English support, fast delivery countdown, and a responsive checkout experience.",
    problem:
      "Restaurant owners were losing up to 30% revenue to delivery aggregator fees and needed a bespoke ordering platform tailored to their menu customization workflows.",
    solution:
      "Engineered an end-to-end full-stack solution featuring Redux Toolkit for complex cart state, an Express order management API with rate limiting, and MongoDB collections for automated receipt generation.",
    role:
      "Full-Stack Developer. Designed the modern UI/UX with responsive mobile-first layouts, engineered the cart state with Redux Toolkit, created API endpoints, and optimized page load times.",
    impact:
      "Achieved 100% mobile-friendly responsive experience, sub-second cart updates with persistent storage, and streamlined the ordering flow to under 60 seconds.",
    duration: "5 Weeks",
    client: "Restaurant Chain",
    image: "/projectImage/pizza.webp",
    technologies: ["Next.js 15", "React 19", "JavaScript", "Tailwind CSS", "Zustand", "Framer Motion", "Swiper"],
    features: [
      {
        title: "Artisan Menu & Category Filtering",
        desc: "Browse stone-baked pizzas, sides, deals, and desserts with instant category switching and search."
      },
      {
        title: "Interactive Pizza Customization",
        desc: "Interactive crust, sauce, cheese, and topping selection with instant visual feedback and dynamic pricing."
      },
      {
        title: "Persistent Cart & Smart Checkout",
        desc: "Redux Toolkit powered cart with local persistence, promo codes, delivery fee calculations, and fast checkout."
      },
      {
        title: "Bilingual Arabic & English UI",
        desc: "Seamless localization with tailored RTL typography and fluid mobile animations."
      }
    ],
    liveLink: "https://pizza-lab-dv1o.vercel.app/",
    githubLink: "https://github.com/ga5e8je99/pizza-lab.git",
    featured: true,
    category: "Full-Stack / E-Commerce"
  },
  {
    id: "proj-3",
    slug: "jobmatch-ai-resume",
    aliases: ["jobmatch-recruitment-portal", "ai-resume"],
    title: "JobMatch AI – Smart ATS Resume Analyzer & Builder",
    tagline: "Build & Optimize Resumes That Pass Applicant Tracking Systems (ATS) with Instant AI Feedback",
    description:
      "AI-powered resume optimization tool that analyzes CVs against ATS criteria, scores keyword alignment, and provides instant actionable recommendations.",
    overview:
      "JobMatch AI is an intelligent resume optimization platform designed to help job seekers bypass Applicant Tracking Systems (ATS) and land more interviews. By parsing resume documents and comparing them against target job descriptions, JobMatch AI delivers real-time ATS compatibility scores, identifies missing critical keywords, validates formatting compliance (ISO A4, single-column standards), and suggests impactful professional phrasing.",
    problem:
      "Over 75% of resumes are automatically rejected by ATS algorithms before a human recruiter ever sees them due to non-compliant formatting, missing keywords, or poor semantic structure.",
    solution:
      "Engineered an AI-assisted analysis engine built with Next.js, Node.js/Express, and Tailwind CSS that evaluates resume content in real-time, provides visual scoring breakdowns (Keywords, Format, Impact), and exports ATS-friendly single-column PDFs.",
    role:
      "Full-Stack Developer. Built the Next.js frontend with interactive scoring dials and real-time document preview, developed document parsing and keyword extraction algorithms, and implemented export pipelines.",
    impact:
      "Empowered candidates to boost ATS readiness scores from ~54% to 94%+, drastically increasing interview callback rates.",
    duration: "6 Weeks",
    client: "HR Tech / Career Platform",
    image: "/projectImage/jobMatch.webp",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Zustand", "MongoDB (Mongoose)", "JWT Auth", "OpenAI API", "PDF.js"],
    features: [
      {
        title: "Instant ATS Readiness Scoring",
        desc: "Real-time score (0-100) evaluating keyword density, formatting compliance, and impact metrics."
      },
      {
        title: "Skill Alignment & Missing Keyword Matrix",
        desc: "Visual breakdown comparing resume skills against industry job requirements with matched and missing badges."
      },
      {
        title: "ATS-Friendly PDF Export",
        desc: "Clean single-column layout generator adhering to ISO A4 standard and machine-readable typography."
      },
      {
        title: "Live In-Browser Document Preview",
        desc: "Interactive simulated document inspector showing line-by-line feedback and optimization tips."
      }
    ],
    liveLink: "https://ai-resume-nine-tau.vercel.app/",
    githubLink: "https://github.com/ga5e8je99/AI-Resume.git",
    featured: true,
    category: "AI / Full-Stack"
  },
  {
    id: "proj-4",
    slug: "event-reservation-dashboard",
    aliases: ["eventy-management", "eventy"],
    title: "Event Management & Reservation Dashboard",
    tagline: "Comprehensive Event Ticketing, Attendance Analytics & Revenue Management",
    description:
      "Centralized administrative portal for tracking event registrations, ticketing quotas, attendee check-ins, and revenue.",
    overview:
      "An end-to-end event management dashboard that streamlines ticket distribution, attendee quotas, registration tracking, and financial analytics for corporate conferences and cultural events.",
    problem:
      "Organizers were losing track of ticket sales and attendee quotas using fragmented spreadsheets, causing check-in bottlenecks and revenue reconciliation errors.",
    solution:
      "Designed an administrative dashboard with real-time quota tracking, MongoDB aggregations for analytics charts, and unique QR ticket verification endpoints.",
    role:
      "Developed administrative dashboard with React, Tailwind UI, Express backend controllers, and MongoDB aggregations.",
    impact:
      "Automated ticket tracking, eliminated manual spreadsheet errors, and slashed check-in wait times by 60%.",
    duration: "6 Weeks",
    client: "Event Management Agency",
    image: "/projectImage/screenshot.webp",
    technologies: ["Next.js 15", "React 19", "Material UI", "Express.js", "MongoDB (Mongoose)", "JWT Auth", "Framer Motion"],
    features: [
      {
        title: "Real-Time Quota & Revenue Analytics",
        desc: "Interactive KPI widgets tracking gross sales, available capacity, and ticket tier velocity."
      },
      {
        title: "Multi-Tier Ticket Management",
        desc: "Custom pricing brackets (Early Bird, VIP, Student) with automated expiration triggers."
      },
      {
        title: "Fast QR Check-in System",
        desc: "Sub-second attendee badge scanning and check-in confirmation to eliminate venue congestion."
      },
      {
        title: "CSV/PDF Export Center",
        desc: "One-click export of financial reconciliations and attendee manifest reports."
      }
    ],
    liveLink: "https://eventy.vercel.app",
    githubLink: "https://github.com/ga5e8je99/eventy",
    featured: true,
    category: "Full-Stack"
  },
  {
    id: "proj-5",
    slug: "bookstore-platform",
    aliases: ["book-store", "bookstore", "book-store-pied-one-90"],
    title: "BookStore – Full-Stack Bookstore Demo",
    tagline: "36 books, a working bag, JWT accounts, and a checkout that saves the order",
    description:
      "Full-stack bookstore demo built with Next.js and React on PostgreSQL: 36-book catalogue, search and genre filters, shopping bag, JWT signup and login, and a checkout that saves the order. No payment provider is connected.",
    overview:
      "BookStore is a full-stack bookstore demo built with Next.js 16 and React 19, with PostgreSQL behind it. The catalogue holds 36 books across fiction, science and bestsellers. It has search and genre filters, a quick-view modal, a shopping bag that takes the promo code BOOK20, signup and login with bcrypt-hashed passwords and a JWT cookie, and a checkout that saves the order. Card, cash on delivery and PayPal sit on the form, but no payment provider is connected, so nothing is charged. The repo also holds a separate Express and Mongoose service and a Next.js admin dashboard for products and orders.",
    problem:
      "This was a practice build. The goal was to carry a store the whole way: a book catalogue, accounts, a cart, an order saved in a database, and an admin view where that order can be managed.",
    solution:
      "Built the store as a Next.js app with route handlers for books, orders, users and auth, a PostgreSQL schema created from code, bcrypt password hashing with a JWT cookie, and a cart held in the browser.",
    role:
      "Solo developer. Built the Next.js pages and layouts, the cart and search logic, the API routes for books, orders, users and auth, the PostgreSQL schema, and the admin dashboard for products and orders.",
    impact:
      "The flow runs end to end: browse 36 books, sign up, add to the bag, and check out with the order saved to the database and visible in the admin dashboard.",
    duration: "4 Weeks",
    client: "Personal demo project",
    image: "/projectImage/bookstore.webp",
    technologies: [
      "Next.js 16",
      "React 19",
      "PostgreSQL",
      "Node.js",
      "JWT Auth",
    ],
    features: [
      {
        title: "Search and Genre Filters",
        desc: "Filter the 36-book catalogue by category, and search by title through the books API."
      },
      {
        title: "Quick View and Add to Bag",
        desc: "A quick-view modal for each book with its cover, price and stock, and an add-to-bag button."
      },
      {
        title: "Shopping Bag and Checkout",
        desc: "A cart that stays in the browser, takes the promo code BOOK20 for 20% off, and a checkout that saves the order. No payment is taken."
      },
      {
        title: "Signup, Login and Order Lookup",
        desc: "Accounts with bcrypt-hashed passwords and a JWT cookie, plus a profile page that finds orders by order ID or email."
      }
    ],
    liveLink: "https://book-store-pied-one-90.vercel.app/",
    githubLink: "https://github.com/ga5e8je99/book-store.git",
    featured: true,
    category: "Full-Stack / E-Commerce"
  },
  {
    id: "proj-6",
    slug: "neo-ai-assistant",
    aliases: ["neo", "neochat", "neo-sigma-nine"],
    title: "NeoChat – Next-Gen Multimodal AI Assistant & Image Generator",
    tagline: "Intelligent AI Assistant with Real-Time Gemini Vision, FLUX Image Generation & Voice Interaction",
    description:
      "Next-generation multimodal AI web application featuring real-time Google Gemini vision, FLUX AI image synthesis, live voice input, and markdown code rendering.",
    overview:
      "NeoChat is a cutting-edge multimodal AI assistant web application engineered with React 19, Material-UI (MUI v7), and Vite. Powered by the Google Gemini API, it provides intelligent conversation, multimodal visual understanding (image upload, drag-and-drop, clipboard paste), AI image generation using FLUX models, real-time voice speech recognition, and formatted code blocks with syntax highlighting via Prism.js.",
    problem:
      "Traditional chat interfaces are often text-only, slow to render rich code, and lack native support for direct visual reasoning, image generation, and voice input without cumbersome external tools.",
    solution:
      "Developed an all-in-one multimodal AI workspace supporting direct Gemini API integration, FLUX image synthesis with custom aspect ratios, speech-to-text voice recognition, and dark/light adaptive themes.",
    role:
      "Lead Frontend Developer & AI Integration Engineer. Built the interface with React 19 and Material-UI, implemented Gemini streaming and multimodal endpoints, integrated FLUX image generation, and engineered speech recognition.",
    impact:
      "Delivered an ultra-responsive AI assistant with sub-second vision analysis, instant image generation, seamless voice dictation, and complete privacy via client-side API key configuration.",
    duration: "4 Weeks",
    client: "AI / Open Source",
    image: "/projectImage/neo.webp",
    technologies: [
      "React",
      "Material-UI",
      "Google Gemini API",
      "Vite",
      "JavaScript",
      "Prism.js",
      "Web Speech API"
    ],
    features: [
      {
        title: "Google Gemini 2.5 Multimodal Vision",
        desc: "Analyze images, diagrams, and screenshots directly via drag-and-drop or clipboard paste."
      },
      {
        title: "FLUX AI Image Generation",
        desc: "Generate high-resolution visual art and concept designs directly using the /image prompt command."
      },
      {
        title: "Live Voice Dictation & Speech Recognition",
        desc: "Hands-free real-time voice input powered by the Web Speech API."
      },
      {
        title: "Syntax Highlighted Code & Markdown",
        desc: "Rich rendering with Prism.js syntax highlighting and one-click code copy across multiple languages."
      }
    ],
    liveLink: "https://neo-sigma-nine.vercel.app/",
    githubLink: "https://github.com/ga5e8je99/neo.git",
    featured: true,
    category: "AI / Frontend"
  },
  {
    id: "proj-7",
    slug: "shifa-clinic",
    aliases: ["shifa", "shifa-clinic-management"],
    title: "Shifa Clinic – Clinic Management System & Patient Portal",
    tagline: "Bilingual clinic operations: one patient record from reception to pharmacy",
    description:
      "Bilingual clinic management app with a staff dashboard and a patient portal, covering patients, appointments, encounters, prescriptions, laboratory, billing and pharmacy stock.",
    overview:
      "Shifa Clinic (عيادات شفاء) is a bilingual clinic management app built on the Next.js App Router with PostgreSQL. Arabic is the default locale and English sits beside it at /en. The staff dashboard runs the clinic: patients with medical history, allergies and chronic conditions; doctors and departments with specialties, fees and rooms; appointments; encounters with vitals, diagnosis and notes; prescriptions that draw on pharmacy stock; a laboratory with test catalogue, orders and results; invoices with line items, VAT and partial payment; pharmacy stock and movements; and six-month revenue and diagnosis reports. The patient portal shows a patient only their own appointments, prescriptions, lab results and invoices, plus a nearby facilities finder that pulls clinics, hospitals, pharmacies and labs from OpenStreetMap.",
    problem:
      "A clinic runs on one record per patient, but that record is touched at four different desks - reception, the doctor's room, the lab and the pharmacy - and each desk should see only its own work. Add a second language and a portal for the patient, and every page has to answer the same question first: who is asking, and what are they allowed to see?",
    solution:
      "One Prisma schema over PostgreSQL holds the clinic: patients, doctors, departments, appointments, encounters, prescriptions, lab orders, invoices and pharmacy stock. Seven roles - ADMIN, DOCTOR, NURSE, RECEPTION, PHARMACIST, LAB and PATIENT - each hold an explicit permission set, and every page calls requirePermission(), so a role without it lands on a forbidden page instead of seeing the module. Writes go through server actions, input is validated with Zod, sessions come from Auth.js credentials with bcrypt hashes and twelve-hour JWTs, and the patient portal is gated on a single portal.access permission.",
    role:
      "Built end to end: the Prisma schema, the role and permission model in src/lib/permissions.ts, the staff dashboard modules, the patient portal, the bilingual dictionary behind every page, and the per-request CSP and security headers.",
    duration: "",
    client: "",
    image: "/projectImage/shifa.webp",
    technologies: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL", "Prisma", "Auth.js v5", "Tailwind CSS", "Zod", "Recharts"],
    features: [
      {
        title: "Encounters, prescriptions and pharmacy stock",
        desc: "A visit records vitals, diagnosis and notes, and writes prescriptions that draw down real pharmacy stock through stock movements."
      },
      {
        title: "Seven roles, one permission check",
        desc: "Each role holds an explicit permission set and every page calls requirePermission(), so a desk sees its module and nothing else."
      },
      {
        title: "Invoices with VAT and partial payment",
        desc: "Line items, a 15% VAT rate on the seeded clinic, partial payment and status tracking, with revenue and new-patient trends over six months."
      },
      {
        title: "Patient portal in Arabic and English",
        desc: "Patients see their own appointments, prescriptions, lab results and invoices, plus a nearby facilities finder built on OpenStreetMap."
      }
    ],
    liveLink: "https://shifa-clinic-alpha.vercel.app",
    githubLink: "https://github.com/ga5e8je99/shifa-clinic",
    category: "Full-Stack / Healthcare"
  },
  {
    id: "proj-8",
    slug: "nilenites",
    aliases: ["nilenites-booking", "nile-nites"],
    title: "NileNites – Hotel, Car Rental & Tour Booking Platform",
    tagline: "Three products, one checkout: rooms, cars and Nile tours",
    description:
      "Hotel, car rental and tour booking platform with live pricing, JWT accounts, printable vouchers and an admin dashboard that confirms manual payments.",
    overview:
      "NileNites books three different things in one flow: hotel rooms across Egyptian and international cities, a rental fleet from economy sedans to a Mustang convertible, and guided tours with Nile cruises. Search filters by city, star rating, price and amenities; rooms price by night and cars and tours by day, recalculated at every step. Checkout collects guest details, takes payment manually through InstaPay, Vodafone Cash or cash on arrival, and issues a printable voucher with a unique reference and a QR. A user dashboard lists bookings with status badges and one-click cancellation; the admin dashboard shows revenue, active bookings and active stays, and confirms or cancels reservations.",
    problem:
      "A travel operator selling rooms, cars and tours has to price three different things by three different clocks - nights, days and fixed packages - through one checkout. With no card processor, the payment has to be confirmed by a person, and the customer still needs something to hand over at the desk.",
    solution:
      "A single Prisma model over PostgreSQL covers hotels, rooms, cars, tours, bookings and payments. Pricing is recalculated server-side on every step of the checkout, JWT sessions ride in HTTP-only cookies over bcrypt hashes, and a booking stays pending until an admin confirms the transfer reference in /admin. The voucher carries a unique reference such as NN-BK-782194 and a QR, and confirmation and cancellation emails go out through Nodemailer when SMTP is configured.",
    role:
      "Built end to end as freelance work: the Prisma data model, the booking and pricing flow, JWT authentication with HTTP-only cookies, the user dashboard with vouchers and cancellation, and the admin dashboard with its revenue KPIs.",
    duration: "Jul – Nov 2023",
    client: "Freelance",
    image: "/projectImage/nilenites.webp",
    technologies: ["Next.js 14", "React 18", "TypeScript", "PostgreSQL", "Prisma", "JWT", "Tailwind CSS", "Nodemailer"],
    features: [
      {
        title: "One checkout for three products",
        desc: "Rooms price by night, cars and tours by day, and every step recalculates the total server-side before the guest sees it."
      },
      {
        title: "Manual payment, confirmed by an admin",
        desc: "InstaPay, Vodafone Cash or cash on arrival, with the transfer reference recorded and the booking held pending until an admin approves it."
      },
      {
        title: "Voucher with a reference and a QR",
        desc: "Every confirmed booking produces a printable voucher carrying a unique reference such as NN-BK-782194."
      },
      {
        title: "Admin dashboard and cancellation",
        desc: "Revenue, active bookings and active stays at a glance, plus confirm and cancel from the reservations table and one-click cancellation for the customer."
      }
    ],
    // The repo is public now, so the source link resolves for a visitor. There
    // is still no deployment (the homepage the repo carried is dead), so the
    // page shows Source Code alone rather than a live button that 404s.
    githubLink: "https://github.com/ga5e8je99/NileNites",
    liveLink: "",
    category: "Full-Stack / Travel"
  },
  {
    id: "proj-9",
    slug: "attendance",
    aliases: ["face-attendance", "attendance-system"],
    title: "Attendance – Face Recognition Attendance System",
    tagline: "Sign-in by face, with the privacy rules written into the demo",
    description:
      "Python attendance app that records presence by recognizing faces from a browser camera or an uploaded photo, with a dashboard, a searchable log and CSV or Excel export.",
    overview:
      "A Streamlit web app that records attendance by recognizing faces. OpenCV does the work: YuNet detects the face and SFace recognizes it. A dashboard shows who is present and absent today with the attendance rate and charts; the log supports name search, a date filter and CSV or Excel export; enrolment adds people from photos or the camera and is protected by an admin login. Passwords are stored as PBKDF2-HMAC-SHA256 hashes and the admin account is created from environment variables on first run.",
    problem:
      "A sign-in sheet records that someone wrote a name, not that the person was there, and any camera system that stores faces is handling personal data from the first photo.",
    solution:
      "Streamlit for the interface, YuNet for detection and SFace for recognition, SQLite for enrolment and the attendance log, and PBKDF2-HMAC-SHA256 for the admin password. A DEMO_MODE flag turns it into a public demo: a privacy banner on every page, enrolment disabled for everyone including the admin, and visitor photos processed in memory without ever being written to disk.",
    role:
      "Built end to end: the recognition pipeline, the enrolment and log schema, the dashboard and exports, the admin gate, and the demo mode that keeps visitor photos out of the database.",
    duration: "",
    client: "",
    image: "/projectImage/attendance.webp",
    technologies: ["Python", "Streamlit", "OpenCV", "SQLite", "Plotly", "Pandas", "openpyxl"],
    features: [
      {
        title: "Recognition from camera or photo",
        desc: "A browser camera, an uploaded photo or the server camera, all going through YuNet detection and SFace recognition."
      },
      {
        title: "A log that can be worked with",
        desc: "Name search, a date filter and CSV or Excel export over the attendance record."
      },
      {
        title: "Enrolment behind an admin login",
        desc: "Adding and deleting people is protected by an admin account whose password is a PBKDF2-HMAC-SHA256 hash."
      },
      {
        title: "Demo mode that respects the data",
        desc: "In demo mode visitor photos are processed in memory and never saved, enrolment is closed to everyone, and a privacy banner sits on every page."
      }
    ],
    liveLink: "https://attendance-hmxddk6e2mrhvwjrysolyy.streamlit.app/",
    githubLink: "https://github.com/ga5e8je99/attendance",
    category: "Python / Computer Vision"
  },
  {
    id: "proj-10",
    slug: "tailor",
    aliases: ["tailor-store", "tailor-bespoke"],
    title: "TAILOR – Bespoke Suits & Modern Menswear Store",
    tagline: "A storefront built around fit, not just a cart",
    description:
      "Angular storefront and NestJS API for a bespoke tailoring business: catalogue, measurements on file, fitting appointments, promo checkout and an admin dashboard.",
    overview:
      "TAILOR is a full-stack conversion of a bespoke menswear project into Angular 19 on the front and NestJS on the back, over PostgreSQL through Prisma. The storefront carries the catalogue with quick view, a wishlist, keyboard search on Ctrl+K or ⌘K, skeleton loaders, a size chart, a slide-over cart, a checkout stepper that takes the MEGA10 promo code, bespoke fitting bookings, a 35-point measurement profile and order tracking. The API at /api handles JWT authentication, CUSTOMER and ADMIN guards, DTO validation and Prisma queries, and the database is seeded with categories, thirteen tailored products, measurement profiles, orders, fittings and inquiries.",
    problem:
      "A tailor does not only sell a garment: the fit has to be measured and kept, a fitting has to be booked, and the customer wants to follow the order after it is placed. A cart alone does not hold any of that.",
    solution:
      "Angular 19 standalone components with signals for the storefront, a NestJS REST API at /api with JWT authentication and CUSTOMER and ADMIN role guards, DTO validation through class-validator, and Prisma over PostgreSQL for categories, products, measurement profiles, orders, fitting appointments and inquiries.",
    role:
      "Built both sides: the Angular storefront with its quick view, cart, checkout stepper and measurement profile, and the NestJS API with JWT auth, role guards, DTO validation and the Prisma schema.",
    duration: "",
    client: "",
    image: "/projectImage/tailor.webp",
    technologies: ["Angular 19", "NestJS", "Prisma", "PostgreSQL", "TypeScript", "JWT", "Passport"],
    features: [
      {
        title: "A 35-point measurement profile",
        desc: "Measurements kept against the customer's account so a repeat order starts from the fit already on file."
      },
      {
        title: "Fitting appointments",
        desc: "Bespoke fitting bookings recorded in the same database as the orders they belong to."
      },
      {
        title: "Checkout with a promo step",
        desc: "A stepper that applies the MEGA10 promo code, with the cart in a slide-over and a VIP delivery bar."
      },
      {
        title: "Role-guarded admin",
        desc: "CUSTOMER and ADMIN guards on the NestJS API, with DTO validation on every write."
      }
    ],
    liveLink: "https://tailor-frontend-zeta.vercel.app/",
    githubLink: "https://github.com/ga5e8je99/tailor",
    category: "Full-Stack / E-commerce"
  },
];

export const INITIAL_SKILLS = [
  { id: "sk-1", name: "React", level: 95, category: "frontend", experience: "3+ years", color: "from-cyan-500 to-blue-500" },
  { id: "sk-2", name: "Next.js", level: 92, category: "frontend", experience: "2+ years", color: "from-gray-700 to-gray-900" },
  { id: "sk-3", name: "TypeScript", level: 88, category: "frontend", experience: "3 years", color: "from-blue-600 to-indigo-700" },
  { id: "sk-4", name: "JavaScript (ES6+)", level: 94, category: "frontend", experience: "4+ years", color: "from-yellow-500 to-amber-600" },
  { id: "sk-5", name: "Tailwind CSS", level: 95, category: "frontend", experience: "3 years", color: "from-teal-500 to-cyan-500" },
  { id: "sk-6", name: "Material UI", level: 90, category: "frontend", experience: "2 years", color: "from-blue-500 to-cyan-600" },
  { id: "sk-7", name: "Node.js", level: 86, category: "backend", experience: "2+ years", color: "from-green-500 to-emerald-600" },
  { id: "sk-8", name: "Express.js", level: 88, category: "backend", experience: "2+ years", color: "from-gray-600 to-gray-800" },
  { id: "sk-9", name: "MongoDB", level: 84, category: "backend", experience: "2+ years", color: "from-green-600 to-emerald-700" },
  { id: "sk-10", name: "Git & GitHub", level: 92, category: "tools", experience: "4 years", color: "from-orange-500 to-red-600" },
  { id: "sk-11", name: "Figma (UI/UX)", level: 85, category: "tools", experience: "2 years", color: "from-purple-500 to-pink-500" },
  { id: "sk-12", name: "Three.js / WebGL", level: 75, category: "frontend", experience: "1.5 years", color: "from-purple-600 to-blue-600" }
];

export const INITIAL_SERVICES = [
  {
    id: "srv-1",
    title: "Full-Stack Web Development",
    description:
      "Modern, responsive web applications built with cutting-edge technologies (Next.js, React, Node.js) for optimal performance and user experience.",
    features: [
      "Custom React & Next.js Applications",
      "Progressive Web Apps (PWA)",
      "High-Performance API Integrations",
      "E-commerce & Custom CMS Solutions",
      "SEO & Mobile-First Optimization"
    ],
    pricing: { basic: "$500", standard: "$1,200", premium: "$2,500" }
  },
  {
    id: "srv-2",
    title: "UI / UX Design",
    description:
      "Intuitive, engaging user interfaces designed in Figma with comprehensive design systems, high-fidelity prototypes, and sleek modern aesthetics.",
    features: [
      "User Journey & Wireframing",
      "Interactive High-Fidelity Prototypes",
      "Design Systems & Component Libraries",
      "Design-to-Code Implementation"
    ],
    pricing: { basic: "$350", standard: "$800", premium: "$1,500" }
  },
  {
    id: "srv-3",
    title: "RESTful API & Database Architecture",
    description:
      "End-to-end backend services with secure REST APIs, database modeling, authentication systems, and cloud deployment.",
    features: [
      "RESTful API & Database Architecture",
      "JWT & Secure Authentication",
      "MongoDB & Cloud Database Modeling",
      "Vercel / Cloud Deployment & CI/CD"
    ],
    pricing: { basic: "$400", standard: "$950", premium: "$1,800" }
  }
];

export const STORAGE_KEYS = {
  PROFILE: "gamal_site_profile",
  PROJECTS: "gamal_site_projects_v3",
  SKILLS: "gamal_site_skills",
  SERVICES: "gamal_site_services",
  APPOINTMENTS: "gamal_site_appointments",
  MESSAGES: "gamal_site_messages",
  AUTH: "gamal_site_auth"
};

// Helper to safely access localStorage in Next.js SSR/Client
export const getStoredItem = (key, fallback) => {
  if (typeof window === "undefined") return fallback;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage:`, e);
    return fallback;
  }
};

export const setStoredItem = (key, value) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event("siteDataUpdated"));
  } catch (e) {
    console.error(`Error saving ${key} to localStorage:`, e);
  }
};

