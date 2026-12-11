export type SkillGroup = {
  label: string;
  /** Daily drivers — rendered bright. */
  primary: string[];
  /** Comfortable with — rendered dim. */
  secondary: string[];
};

// Source: latest CV "Tech Stack" section.
export const skillGroups: SkillGroup[] = [
  { label: "Languages", primary: ["JavaScript", "TypeScript"], secondary: ["Go", "Python", "PHP", "SQL"] },
  { label: "Frontend", primary: ["React", "Next.js", "Tailwind CSS"], secondary: ["Material UI"] },
  { label: "Backend", primary: ["Express.js"], secondary: ["NestJS", "Laravel"] },
  { label: "State & data", primary: [], secondary: ["Redux", "Zustand", "React Query"] },
  { label: "Databases", primary: [], secondary: ["PostgreSQL", "MongoDB", "MySQL"] },
  { label: "Tools & DevOps", primary: [], secondary: ["Git", "Jira", "Postman", "Vercel", "Render", "Docker", "Linux"] },
];

export const marquee = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "NestJS", "PostgreSQL", "MongoDB", "Docker"];
