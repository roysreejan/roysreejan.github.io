export type Experience = {
  company: string;
  note?: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
  tags: string[];
};

// Newest first. Source: latest CV.
export const experience: Experience[] = [
  {
    company: "TechnoNext Software Ltd.",
    note: "a concern of US-Bangla Group",
    role: "Junior Software Engineer",
    period: "Sep 2025 — Aug 2026",
    summary:
      "Shipping end-to-end frontend features and keeping existing products fast and maintainable.",
    points: [
      "Delivered end-to-end frontend features from development to production deployment.",
      "Refactored and enhanced existing applications to improve code quality, maintainability and performance.",
      "Collaborated with cross-functional teams to translate business requirements into reliable software.",
      "Investigated and resolved complex issues while ensuring timely delivery of new features.",
    ],
    tags: ["React", "Next.js", "TypeScript", "Production deploys"],
  },
  {
    company: "kuiperZ",
    role: "Junior Software Engineer",
    period: "Feb 2025 — Aug 2025",
    summary: "Reusable React components, API integration and a faster, more accessible frontend.",
    points: [
      "Developed and maintained reusable React.js components using modern JavaScript (ES6+).",
      "Integrated RESTful APIs to build dynamic, responsive and interactive interfaces.",
      "Optimised frontend performance, SEO and accessibility to deliver a faster, more inclusive experience for users.",
      "Worked in Agile/Scrum with Git best practices and code reviews.",
    ],
    tags: ["React", "Next.js", "REST APIs", "SEO & a11y"],
  },
  {
    company: "HelloTask Platform Ltd.",
    role: "Junior Software Engineer",
    period: "Jan 2023 — Dec 2023",
    summary: "Responsive UI from Figma, cross-device fixes and tighter API integration.",
    points: [
      "Built and maintained responsive UI components using React.js and Tailwind CSS.",
      "Debugged and fixed UI inconsistencies across devices to keep the experience consistent on every screen size.",
      "Worked with backend developers to optimise API integration and performance.",
      "Implemented styling and layout improvements from Figma designs.",
    ],
    tags: ["React", "Next.js", "Tailwind CSS", "Figma → code"],
  },
];
