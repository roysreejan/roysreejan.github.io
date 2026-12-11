export type ProjectCategory = "professional" | "personal" | "hardware";

/**
 * Card image (16:10, in public/images/projects/). Use a real screenshot or photo when one exists.
 * Confidential company work gets an illustration instead — say so in the alt text.
 */
export type ProjectVisual = { src: string; alt: string };

export type Project = {
  title: string;
  /** Small mono label above the title, e.g. "FULL-STACK · LIVE". */
  label: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  visual: ProjectVisual;
  /** source = main repo; api = a separate back-end repo, if any. */
  links?: { live?: string; source?: string; api?: string };
};

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "professional", label: "Professional" },
  { id: "personal", label: "Personal" },
  { id: "hardware", label: "Hardware" },
];

// Source: latest CV + GitHub. Newest / most relevant first.
export const projects: Project[] = [
  {
    title: "PhotoFlow",
    label: "Full-stack · Personal · Live",
    category: "personal",
    description:
      "A full-stack social media app where people share photos, connect with others, and interact through likes and comments.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Next.js"],
    visual: { src: "/images/projects/photoflow.jpg", alt: "PhotoFlow login screen with an illustrated hero image" },
    links: {
      live: "https://photoflow-console.vercel.app/",
      source: "https://github.com/roysreejan/photoflow-console",
    },
  },
  {
    title: "E-Commerce Platform",
    label: "Professional · E-commerce",
    category: "professional",
    description:
      "A scalable e-commerce application with authentication, onboarding, product management and seamless API integration.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
    visual: { src: "/images/projects/ecommerce.svg", alt: "Illustration of an online store with product cards and a cart" },
  },
  {
    title: "Food Delivery Platform",
    label: "Professional · Food ordering",
    category: "professional",
    description:
      "A responsive food ordering platform — UI improvements, bug fixes and performance optimisation across the ordering flow.",
    stack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    visual: { src: "/images/projects/food-delivery.svg", alt: "Illustration of a food delivery app tracking an order on a map" },
  },
  {
    title: "Learning Management System",
    label: "Professional · EdTech",
    category: "professional",
    description:
      "An online learning platform with course management, lesson delivery, authentication and API integration.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
    visual: { src: "/images/projects/lms.svg", alt: "Illustration of a course player with lessons and progress" },
  },
  {
    title: "Digital Workflow Platform",
    label: "Professional · Business tools",
    category: "professional",
    description:
      "A business workflow application with secure authentication, pricing configuration, analytics and responsive interfaces.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
    visual: { src: "/images/projects/workflow.svg", alt: "Illustration of a workflow pipeline with approvals and analytics" },
  },
  {
    title: "Mini E-Commerce",
    label: "Full-stack · 2025 · Live",
    category: "personal",
    description:
      "A small store with a persistent cart, cart sidebar and validated checkout, backed by its own Express and MongoDB API for products and cart management.",
    stack: ["Next.js", "TypeScript", "Zustand", "React Query", "Express.js", "MongoDB"],
    visual: { src: "/images/projects/mini-ecommerce.jpg", alt: "Mini E-Commerce product grid with prices and add-to-cart buttons" },
    links: {
      live: "https://mini-e-com-console.vercel.app",
      source: "https://github.com/roysreejan/mini-e-com-console",
      api: "https://github.com/roysreejan/mini-e-com-core",
    },
  },
  {
    title: "ShopNex",
    label: "Frontend · 2025 · Live",
    category: "personal",
    description:
      "An e-commerce storefront with product listings, product detail pages, a shopping cart and contact page, animated with Framer Motion.",
    stack: ["React", "Vite", "Tailwind CSS", "React Router", "Framer Motion"],
    visual: { src: "/images/projects/shopnex.jpg", alt: "ShopNex home page with an autumn sale hero banner" },
    links: {
      live: "https://shopnex-sreejan-roys-projects.vercel.app",
      source: "https://github.com/roysreejan/shopnex",
    },
  },
  {
    title: "Estate",
    label: "Frontend · 2025 · Live",
    category: "personal",
    description:
      "A real-estate site that showcases properties in a responsive slider, with testimonials and a working contact form via Web3Forms.",
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Web3Forms"],
    visual: { src: "/images/projects/estate.jpg", alt: "Estate home page with a house at dusk and the headline Explore homes that fit your dreams" },
    links: {
      live: "https://estate-sreejan-roys-projects.vercel.app",
      source: "https://github.com/roysreejan/estate",
    },
  },
  {
    title: "Quantro",
    label: "Landing page · 2025 · Live",
    category: "personal",
    description:
      "A responsive business landing page with smooth animations, Swiper carousels and a pricing section that adjusts to the product count.",
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Swiper"],
    visual: { src: "/images/projects/quantro.jpg", alt: "Quantro landing page with the headline We boost the growth for Startup to Fortune 500 Companies" },
    links: {
      live: "https://quantro.vercel.app/",
      source: "https://github.com/roysreejan/quantro",
    },
  },
  {
    title: "Dehonk",
    label: "IoT · Arduino · 2022",
    category: "hardware",
    description:
      "A device that detects car-horn noise pollution in cities: an Arduino Nano and honk module with hardware debounce, uploading readings to a server over GPRS.",
    stack: ["Arduino Nano", "SIM800L", "GPRS", "C++"],
    visual: { src: "/images/projects/dehonk.jpg", alt: "Dehonk circuit board with an Arduino Nano and SIM800L module" },
    links: { source: "https://github.com/roysreejan/Dehonk" },
  },
  {
    title: "Gesture Control Car",
    label: "Robotics · Arduino · 2022",
    category: "hardware",
    description:
      "A car driven by hand gestures: an accelerometer reads the gesture and sends commands wirelessly over NRF24L01 to an L298N motor driver.",
    stack: ["Arduino", "NRF24L01", "L298N", "Accelerometer"],
    visual: { src: "/images/projects/gesture-car.jpg", alt: "Gesture-controlled robot car with Arduino and motor driver" },
    links: { source: "https://github.com/roysreejan/GestureControlCarRx" },
  },
  {
    title: "Army Camp",
    label: "Computer graphics · 2021",
    category: "personal",
    description:
      "An OpenGL scene in C++ with day, evening, night and rainy moods, plus a sound system to match each scene.",
    stack: ["C++", "OpenGL", "GLUT"],
    visual: { src: "/images/projects/army-camp.jpg", alt: "Army Camp OpenGL scene with soldiers, tents, a tank and a helicopter" },
    links: { source: "https://github.com/roysreejan/Army_Camp" },
  },
];
