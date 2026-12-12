// Copy for the narrative (story) home page. Both languages, same facts as the
// quiet site: three years, 20+ projects, six case studies, no unverified numbers.

// Ten case studies: the platforms first, then the product builds, then the
// demos and tools. New work slots in by weight rather than by date.
export const ORDER = [
  "masar-erp",
  "shifa-clinic",
  "nilenites",
  "tailor",
  "sky-3d-weather",
  "pizzahouse-delivery",
  "jobmatch-ai-resume",
  "event-reservation-dashboard",
  "attendance",
  "bookstore-platform",
];

// The stack the work is actually built on: taken from the six case studies and
// the CV (TypeScript, React, Next.js, Tailwind, Node, NestJS, Express,
// PostgreSQL, Prisma, MongoDB, Docker, Three.js/WebGL, Redux, Auth.js, Vercel).
export const TECH = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "NestJS",
  "Express",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Docker",
  "Three.js",
  "WebGL",
  "Redux",
  "Auth.js",
  "REST APIs",
  "Vercel",
  "Git",
];

export const BLURBS = {
  en: {
    "masar-erp":
      "Multi-tenant ERP with double-entry accounting, inventory under row-level locking, and executive analytics.",
    "sky-3d-weather":
      "A 3D globe for world weather with live forecasts, built on Three.js and the OpenWeather API.",
    "pizzahouse-delivery":
      "Pizza ordering and delivery: topping customisation, a cart that survives reloads, fast checkout.",
    "jobmatch-ai-resume":
      "A resume analyser that scores a CV against ATS criteria and exports an ATS-friendly PDF.",
    "event-reservation-dashboard":
      "Event ticketing dashboard: quota tracking, QR check-in and revenue analytics.",
    "bookstore-platform":
      "Bookstore demo: 36-book catalogue, bag, JWT accounts, and a checkout that saves the order.",
    "shifa-clinic":
      "Bilingual clinic management: patients, encounters, prescriptions, labs, billing and a patient portal, behind seven roles.",
    nilenites:
      "Hotels, car rental and Nile tours in one checkout, with manual payment confirmed by an admin and a printable voucher.",
    tailor:
      "Bespoke menswear storefront on Angular and NestJS, with a 35-point measurement profile and fitting bookings.",
    attendance:
      "Face-recognition attendance in Python and OpenCV, with a demo mode that never writes a visitor photo to disk.",
  },
  ar: {
    "masar-erp":
      "نظام ERP متعدد المستأجرين: دفتر أستاذ مزدوج، ومخزون بأقفال تزامن، ولوحات تحليلات تنفيذية.",
    "sky-3d-weather":
      "كرة أرضية ثلاثية الأبعاد لطقس العالم مع توقعات فورية، مبنية على Three.js و OpenWeather.",
    "pizzahouse-delivery":
      "تطبيق طلب وتوصيل بيتزا: تخصيص المكونات، وسلة تبقى بعد إعادة التحميل، وإتمام طلب سريع.",
    "jobmatch-ai-resume":
      "أداة تحلل السيرة الذاتية مقابل معايير ATS وتصدر نسخة PDF متوافقة معها.",
    "event-reservation-dashboard":
      "لوحة إدارة تذاكر الفعاليات: تتبع الحصص، وتسجيل حضور بـ QR، وتحليلات الإيرادات.",
    "bookstore-platform":
      "متجر كتب تجريبي: 36 كتابًا، وسلة، وحسابات JWT، وإتمام طلب يحفظ الطلب في قاعدة البيانات.",
    "shifa-clinic":
      "إدارة عيادات ثنائية اللغة: المرضى والزيارات والوصفات والتحاليل والفواتير وبوابة للمريض، خلف سبعة أدوار.",
    nilenites:
      "فنادق وتأجير سيارات ورحلات نيلية في إتمام طلب واحد، بدفع يدوي يؤكده المشرف وقسيمة قابلة للطباعة.",
    tailor:
      "متجر بدلات مفصلة بواجهة Angular وخلفية NestJS، مع ملف قياسات من 35 نقطة وحجوزات قياس.",
    attendance:
      "حضور بالتعرف على الوجه بـ Python وOpenCV، مع وضع عرض لا يكتب صورة أي زائر على القرص.",
  },
};

export const STORY = {
  en: {
    nav: {
      work: "Work",
      about: "About",
      experience: "Experience",
      contact: "Contact",
      cv: "CV",
      lang: "العربية",
      roleShort: "Full-Stack Engineer",
      label: "Sections",
    },
    hero: {
      eyebrow: "Full-Stack Software Engineer · Cairo, Egypt",
      titleA: "Hi, I'm Gamal —",
      titleB: "I build and ship web applications.",
      intro:
        "Since 2023 I've taken products from the first screen to the deployed build: React and Next.js up front, Node and PostgreSQL behind. ERPs, weather globes, food ordering, hiring tools.",
      cta: "Explore my work",
      avail: "Available for work",
      base: "Cairo, Egypt · works remotely",
      cvCard: "Download CV",
      featuredLabel: "Featured · 01",
      featuredSub: "Multi-tenant ERP",
      metrics: [
        { val: "3+", label: "Years building" },
        { val: "20+", label: "Projects shipped" },
        { val: "Remote", label: "Cairo · GMT+2" },
      ],
      stripLabel: "Chapters",
    },
    strip: [
      { num: "01", label: "The work" },
      { num: "02", label: "The person" },
      { num: "03", label: "The record" },
      { num: "04", label: "For clients" },
      { num: "05", label: "Contact" },
    ],
    work: {
      eyebrow: "01 — Selected work",
      bandSmall: "ten projects,",
      bandBig: "BUILT END TO END",
      title: "Live, or with the code open",
      lead: "A clinic, an ERP, a travel booking platform, a tailor's store, a weather globe, and more. Ten things I designed, built and shipped.",
      live: "Live",
      code: "Code",
      case: "Case study",
      prev: "Previous project",
      next: "Next project",
    },
    about: {
      eyebrow: "02 — The person",
      bandSmall: "three years,",
      bandBig: "OF BUILDING",
      title: "How I work",
      bio1:
        "Hello! I'm Gamal Ahmed, a dedicated Full Stack Developer with three years of experience in building modern, scalable, and user-friendly web applications.",
      bio2:
        "I started my journey with front-end development, mastering HTML, CSS, JavaScript, and React. With time, I expanded my expertise to back-end technologies such as Node.js, Express.js, and MongoDB, which enabled me to build complete, end-to-end solutions that deliver real value to users.",
      stackFrontend: "Frontend",
      stackBackend: "Backend",
      stackTools: "Tools",
      facts: [
        { k: "Experience", v: "3 years building for the web" },
        { k: "Delivered", v: "20+ projects" },
        { k: "Based", v: "Cairo, Egypt · works remotely" },
      ],
    },
    experience: {
      eyebrow: "03 — The record",
      title: "Where I have worked",
      education: "Education",
      roles: [
        {
          role: "Independent / Freelance Full-Stack Developer",
          org: "Self-employed",
          line:
            "Client and product work. Lead architect of Masar ERP, a multi-tenant ERP platform, Jun – Nov 2026.",
          period: "2023 – Present",
          place: "Remote",
        },
        {
          role: "Software Engineer",
          org: "FXENGIN",
          line:
            "Bilingual payment mini app, employee ID card generator, and attendance tooling.",
          period: "Jun 2026 – Nov 2026",
          place: "Egypt",
        },
        {
          role: "B.Sc. Computers & Informatics",
          org: "Suez Canal University",
          line: "",
          period: "2020 – 2025",
          place: "Ismailia, Egypt",
        },
      ],
      cv: "Download CV (PDF)",
    },
    clients: {
      eyebrow: "04 — For clients",
      title: "What I take on",
      lead:
        "If you need a site, an internal tool or a dashboard built, I take it from scope to launch: discovery, a plan, weekly builds, then handover.",
      items: [
        {
          title: "Full-stack web applications",
          text:
            "Next.js and React on the front, Node and PostgreSQL behind, built to run in production.",
        },
        {
          title: "APIs and databases",
          text:
            "REST endpoints, data models, authentication and the deployment around them.",
        },
        {
          title: "Design to code",
          text:
            "Figma files turned into responsive, accessible pages that match the design.",
        },
      ],
      cta: "Tell me about your project",
      ctaNote: "Typically replies within 24 hours",
    },
    contact: {
      eyebrow: "05 — Contact",
      title: "Email is the fastest way to reach me",
      note:
        "Based in Cairo, working remotely with clients in Egypt and abroad. If you are hiring, the CV and the case studies above cover the rest; if you have a project, send me a line about what you need and a rough timeline.",
      whatsapp: "WhatsApp",
      github: "GitHub",
      linkedin: "LinkedIn",
      cv: "Download CV (PDF)",
    },
    footer: {
      role: "Full-Stack Web Developer",
      note: "Cairo, Egypt · GMT+2",
      rights: "© 2026 Gamal Ahmed",
      top: "Back to top",
    },
  },
  ar: {
    nav: {
      work: "أعمالي",
      about: "عني",
      experience: "الخبرات",
      contact: "تواصل",
      cv: "السيرة الذاتية",
      lang: "English",
      roleShort: "مهندس برمجيات",
      label: "الأقسام",
    },
    hero: {
      eyebrow: "مهندس برمجيات Full-Stack · القاهرة، مصر",
      titleA: "أهلاً، أنا جمال —",
      titleB: "أبني تطبيقات ويب وأنزّلها.",
      intro:
        "منذ ٢٠٢٣ أتولى المنتج من أول شاشة حتى النشر: React وNext.js في الواجهة، وNode وPostgreSQL في الخلف. أنظمة ERP، وطقس ثلاثي الأبعاد، وتطبيقات طلب طعام، وأدوات توظيف.",
      cta: "استكشف أعمالي",
      avail: "متاح للمشاريع الجديدة",
      base: "القاهرة، مصر · أعمل عن بُعد",
      cvCard: "السيرة الذاتية",
      featuredLabel: "مشروع مميز · 01",
      featuredSub: "نظام ERP متكامل",
      metrics: [
        { val: "+3", label: "سنوات خبرة" },
        { val: "+20", label: "مشروعًا منجزًا" },
        { val: "عن بُعد", label: "القاهرة · GMT+2" },
      ],
      stripLabel: "الفصول",
    },
    strip: [
      { num: "01", label: "الأعمال" },
      { num: "02", label: "الشخص" },
      { num: "03", label: "السجل" },
      { num: "04", label: "للعملاء" },
      { num: "05", label: "تواصل" },
    ],
    work: {
      eyebrow: "01 — أعمال مختارة",
      bandSmall: "عشرة مشاريع،",
      bandBig: "مبنية من أولها لآخرها",
      title: "حية، أو بكودها مفتوح",
      lead: "عيادة، ونظام ERP، ومنصة حجوزات سفر، ومتجر بدلات، وكرة طقس، وغيرها. عشرة أشياء صممتها وبنيتها وأطلقتها.",
      live: "معاينة حية",
      code: "الكود",
      case: "تفاصيل المشروع",
      prev: "المشروع السابق",
      next: "المشروع التالي",
    },
    about: {
      eyebrow: "02 — الشخص",
      bandSmall: "ثلاث سنوات،",
      bandBig: "من البناء",
      title: "كيف أعمل",
      bio1:
        "أهلاً بك! أنا جمال أحمد، مطور برمجيات ويب متكامل (Full-Stack Developer) بخبرة عملية تمتد لثلاث سنوات في بناء تطبيقات ويب عصرية، سريعة، وسهلة الاستخدام.",
      bio2:
        "انطلقت مسيرتي بالتركيز على الواجهات الأمامية وإتقان React و Next.js و TypeScript، ومع الوقت طورت خبراتي في الواجهات الخلفية وقواعد البيانات مثل Node.js و Express و MongoDB، مما مكنني من قيادة بناء مشاريع كاملة من الصفر حتى الإطلاق.",
      stackFrontend: "الواجهة الأمامية",
      stackBackend: "الخلفية",
      stackTools: "الأدوات",
      facts: [
        { k: "الخبرة", v: "ثلاث سنوات في بناء الويب" },
        { k: "المنجز", v: "أكثر من 20 مشروعًا" },
        { k: "المقر", v: "القاهرة، مصر · أعمل عن بُعد" },
      ],
    },
    experience: {
      eyebrow: "03 — السجل",
      title: "أين عملت",
      education: "التعليم",
      roles: [
        {
          role: "مطور متكامل مستقل",
          org: "عمل حر",
          line:
            "أعمال لعملاء ومنتجات. المهندس المعماري الرئيسي لنظام Masar ERP، منصة ERP متعددة المستأجرين، يونيو – نوفمبر 2026.",
          period: "2023 – الآن",
          place: "عن بُعد",
        },
        {
          role: "مهندس برمجيات",
          org: "FXENGIN",
          line:
            "تطبيق دفع ثنائي اللغة، ومولّد بطاقات هوية للموظفين، وأداة حضور وانصراف.",
          period: "يونيو 2026 – نوفمبر 2026",
          place: "مصر",
        },
        {
          role: "بكالوريوس الحاسبات والمعلومات",
          org: "جامعة قناة السويس",
          line: "",
          period: "2020 – 2025",
          place: "الإسماعيلية، مصر",
        },
      ],
      cv: "تحميل السيرة الذاتية (PDF)",
    },
    clients: {
      eyebrow: "04 — للعملاء",
      title: "ما أقدمه",
      lead:
        "لو تحتاج موقعًا أو أداة داخلية أو لوحة تحكم، أتولى العمل من التحديد حتى الإطلاق: فهم المطلوب، خطة، تسليمات أسبوعية، ثم تسليم نهائي.",
      items: [
        {
          title: "تطبيقات ويب متكاملة",
          text:
            "Next.js و React في الواجهة، و Node و PostgreSQL في الخلف، مبنية للعمل الفعلي.",
        },
        {
          title: "واجهات API وقواعد بيانات",
          text: "نقاط REST، ونماذج بيانات، ومصادقة، والنشر الذي يحيط بها.",
        },
        {
          title: "من التصميم إلى الكود",
          text: "تحويل ملفات Figma إلى صفحات متجاوبة وسهلة الوصول مطابقة للتصميم.",
        },
      ],
      cta: "احكِ لي عن مشروعك",
      ctaNote: "عادة ما يتم الرد خلال 24 ساعة",
    },
    contact: {
      eyebrow: "05 — تواصل",
      title: "البريد الإلكتروني أسرع طريقة للوصول إليّ",
      note:
        "أعمل من القاهرة مع عملاء في مصر وخارجها. لو كنت تُوظّف، السيرة الذاتية ودراسات المشاريع أعلاه تغطي الباقي؛ ولو لديك مشروع، اكتب لي سطرين عمّا تحتاجه وإطار زمني تقريبي.",
      whatsapp: "واتساب",
      github: "GitHub",
      linkedin: "LinkedIn",
      cv: "تحميل السيرة الذاتية (PDF)",
    },
    footer: {
      role: "مطور ويب متكامل",
      note: "القاهرة، مصر · GMT+2",
      rights: "© 2026 جمال أحمد",
      top: "إلى الأعلى",
    },
  },
};

export const CONTACT = {
  email: "gamal.ahmed.dev@gmail.com",
  whatsapp: "https://wa.me/201285645073",
  whatsappLabel: "+20 128 564 5073",
  github: "https://github.com/ga5e8je99",
  githubLabel: "github.com/ga5e8je99",
  linkedin: "https://linkedin.com/in/gamal-ahmed--",
  cv: "/Gamal_Ahmed_Resume.pdf",
};
