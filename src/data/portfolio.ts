export type ProjectCategory = "All" | "Full-Stack" | "Flutter" | "AI / ML";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const portfolioData = {
  personal: {
    name: "Ankit Sharma",
    initials: "AS",
    role: "Full-Stack Developer | Flutter Developer",
    tagline:
      "Building scalable cross-platform mobile apps, real-time web platforms, and vision-powered software.",
    summary:
      "BCA graduate and Flutter Developer with 3+ years of experience in mobile application development. Experienced in building scalable and user-friendly applications using Flutter, Dart, Firebase, REST APIs, Node.js, React.js, MySQL and Supabase. Strong understanding of application architecture, API integration, authentication, database management, real-time features and third-party service integration. Also experienced in AI/ML and Python-based projects involving OCR, computer vision, PDF analysis and YOLO object detection.",
    email: "ank440851@gmail.com",
    phone: "9351779792",
    location: "Jaipur, Rajasthan, India",
    availability: "Open to Full-Stack & Flutter Roles",
    // Add your social URLs here when ready; empty strings are hidden cleanly.
    socials: {
      github: "",
      linkedin: "",
    },
  },
  stats: [
    { label: "Experience", value: "3+ Years" },
    { label: "Core Focus", value: "Flutter & Next.js" },
    { label: "Backend & DB", value: "Node, Dart, MySQL, Supabase" },
    { label: "AI / Vision", value: "OCR, YOLO, PDF Analysis" },
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "University of Rajasthan",
    period: "2020 – 2023",
    location: "Jaipur, Rajasthan, India",
  },
  experiences: [
    {
      id: "groxlabs-swe",
      role: "Software Engineer",
      company: "Groxlabs",
      period: "Feb 2026 – Present",
      current: true,
      summary:
        "Developing and maintaining full-stack web applications, real-time communication workflows, and production backend services.",
      highlights: [
        "Developed and maintained full-stack web and software applications.",
        "Built frontend interfaces using React.js, Next.js, JavaScript and TypeScript.",
        "Developed and integrated REST APIs and backend services.",
        "Designed and managed databases using MySQL and Supabase.",
        "Implemented authentication, authorization and role-based workflows.",
        "Integrated third-party services and APIs.",
        "Worked on real-time features using WebSocket and Socket.io.",
        "Debugged application issues, improved system performance, and handled deployment, testing and production troubleshooting.",
      ],
      stack: [
        "React.js",
        "Next.js",
        "TypeScript",
        "REST APIs",
        "MySQL",
        "Supabase",
        "WebSocket",
        "Socket.io",
      ],
    },
    {
      id: "dorays-flutter-b2b",
      role: "Flutter Developer",
      company: "Dorays",
      period: "Feb 2025 – Jan 2026",
      summary:
        "Architected and delivered an end-to-end B2B marketplace mobile app and Dart Shelf backend for statue and religious product sellers.",
      highlights: [
        "Developed a B2B marketplace application for statue and religious product sellers.",
        "Implemented user authentication and JWT-based login.",
        "Created shop and product management functionality with categories, trending products and shop details.",
        "Implemented product image upload, compression and storage.",
        "Built product detail and seller interaction features.",
        "Developed backend APIs using Dart Shelf and MySQL.",
      ],
      stack: [
        "Flutter",
        "Dart",
        "Dart Shelf",
        "MySQL",
        "JWT Auth",
        "Image Compression",
      ],
    },
    {
      id: "dorays-flutter-core",
      role: "Flutter Developer",
      company: "Dorays",
      period: "July 2023 – Dec 2024",
      summary:
        "Built cross-platform mobile applications with reusable UI systems, reactive state management, and Firebase integrations.",
      highlights: [
        "Developed cross-platform mobile applications using Flutter and Dart.",
        "Built responsive and reusable UI components.",
        "Implemented state management using GetX.",
        "Integrated REST APIs and backend services.",
        "Worked with Firebase Authentication, FCM and Firebase Storage.",
      ],
      stack: [
        "Flutter",
        "Dart",
        "GetX",
        "REST APIs",
        "Firebase Auth",
        "FCM",
        "Firebase Storage",
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: "b2b-marketplace",
      title: "B2B Statue & Religious Marketplace",
      subtitle: "Dorays • Full-Stack Mobile & API System",
      category: "Flutter",
      badge: "Production App",
      description:
        "A dedicated B2B commerce mobile application connecting statue and religious product sellers with buyers, backed by custom Dart Shelf APIs and MySQL.",
      highlights: [
        "JWT-authenticated seller & buyer onboarding",
        "Shop profiles, product categories & trending product discovery",
        "Client-side image compression, upload & cloud storage pipeline",
        "Direct product detail views and seller interaction flows",
      ],
      stack: ["Flutter", "Dart", "Dart Shelf", "MySQL", "JWT", "REST APIs"],
    },
    {
      id: "realtime-web-platform",
      title: "Real-Time Full-Stack Web Platform",
      subtitle: "Groxlabs • Modern Web Architecture",
      category: "Full-Stack",
      badge: "Production Web",
      description:
        "Scalable web platform built with Next.js, React, and TypeScript featuring role-based access control, third-party API integrations, and live Socket.io updates.",
      highlights: [
        "Type-safe React.js & Next.js UI interfaces",
        "Authentication, authorization & role-based workflows",
        "Live bidirectional events powered by WebSocket & Socket.io",
        "Relational data modeling & queries across MySQL and Supabase",
      ],
      stack: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Supabase",
        "MySQL",
        "Socket.io",
      ],
    },
    {
      id: "cross-platform-firebase-suite",
      title: "Cross-Platform Mobile Suite",
      subtitle: "Dorays • Modular Flutter Architecture",
      category: "Flutter",
      badge: "Mobile Engineering",
      description:
        "Reusable, responsive cross-platform Flutter applications engineered for smooth performance, real-time notifications, and clean GetX state management.",
      highlights: [
        "Responsive multi-screen component library in Flutter & Dart",
        "Predictable routing & reactive state management with GetX",
        "Push notifications via Firebase Cloud Messaging (FCM)",
        "Secure authentication & asset persistence with Firebase Storage",
      ],
      stack: [
        "Flutter",
        "Dart",
        "GetX",
        "Firebase Auth",
        "FCM",
        "Firebase Storage",
      ],
    },
    {
      id: "ai-vision-ocr-lab",
      title: "AI/ML Computer Vision & Document Suite",
      subtitle: "Python • OCR, YOLO & PDF Analysis",
      category: "AI / ML",
      badge: "Applied AI",
      description:
        "Python-based intelligent automation and computer vision workflows covering optical character recognition, structured PDF analysis, and YOLO object detection.",
      highlights: [
        "Automated text extraction & parsing using OCR pipelines",
        "Structured document & PDF layout analysis",
        "Real-time object detection workflows built with YOLO",
        "Clean Python integration bridges for downstream applications",
      ],
      stack: ["Python", "OCR", "Computer Vision", "YOLO", "PDF Analysis"],
    },
  ] as ProjectItem[],
  skills: [
    {
      id: "mobile",
      title: "Mobile & Cross-Platform",
      description:
        "3+ years crafting responsive, production-grade mobile experiences.",
      items: ["Flutter", "Dart", "Android", "Java", "Kotlin", "GetX"],
    },
    {
      id: "frontend",
      title: "Frontend & Web",
      description:
        "Modern, accessible, fast web interfaces built with React and Next.js.",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
      ],
    },
    {
      id: "backend",
      title: "Backend & Real-Time",
      description:
        "API design, role-based auth, and low-latency real-time messaging.",
      items: [
        "Node.js",
        "Dart Shelf",
        "REST APIs",
        "WebSocket",
        "Socket.io",
        "JWT Auth",
      ],
    },
    {
      id: "database",
      title: "Databases & Cloud",
      description:
        "Relational schemas, realtime sync, notifications, and cloud storage.",
      items: [
        "MySQL",
        "Supabase",
        "Firebase Realtime Database",
        "Firebase Auth",
        "FCM",
        "Firebase Storage",
      ],
    },
    {
      id: "aiml",
      title: "AI / ML & Vision",
      description:
        "Applied computer vision and document intelligence in Python.",
      items: [
        "Python",
        "OCR",
        "Computer Vision",
        "PDF Analysis",
        "YOLO Object Detection",
      ],
    },
  ] as SkillGroup[],
};
