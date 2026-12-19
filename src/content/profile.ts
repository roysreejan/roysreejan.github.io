// Single source of truth for personal info. Keep in sync with public/resume/Sreejan_Roy_CV.pdf.

export const profile = {
  name: "Sreejan Roy",
  firstName: "Sreejan",
  lastName: "Roy",
  role: "Junior Software Engineer",
  location: "Dhaka, Bangladesh",
  email: "sreejanroy.dev@gmail.com",
  phone: "+880 1521-526627",
  phoneHref: "tel:+8801521526627",
  site: "https://sreejanroy.me",
  resume: "/resume/Sreejan_Roy_CV.pdf",
  photo: "/images/sreejan.webp",
  photoBlur: "data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAVABADASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAMBAgT/xAAhEAACAgICAQUAAAAAAAAAAAABAgADBBEhMSIVQmHB8f/EABQBAQAAAAAAAAAAAAAAAAAAAAH/xAAXEQADAQAAAAAAAAAAAAAAAAAAARFh/9oADAMBAAIRAxEAPwBDu7eKaDHot1IF2RjWABRaT2UbUw5eU6ZZqrceABBI4PxCzPetXJQMX5BA2Rz+QjoqTRF+vULNjfUspAv3r2/cIRYI/9k=",
  tagline:
    "I build fast, accessible and good-looking web apps with React, Next.js and TypeScript — from Figma file to production.",
  summary:
    "Software engineer with a strong foundation in both front-end and back-end development. I build responsive, user-centric interfaces and contribute to scalable server-side solutions — with a soft spot for clean code, intuitive design and collaborative, agile teams.",
  socials: [
    { label: "GitHub", href: "https://github.com/roysreejan", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/roysreejan", icon: "linkedin" },
    { label: "Email", href: "mailto:sreejanroy.dev@gmail.com", icon: "mail" },
  ],
} as const;

/** Sections shown in the floating tab bar, in page order. `id` must match the section's id. */
export const navLinks = [
  { label: "Intro", icon: "home", id: "top" },
  { label: "About", icon: "user", id: "about" },
  { label: "Career", icon: "briefcase", id: "experience" },
  { label: "Work", icon: "code", id: "work" },
  { label: "Contact", icon: "mail", id: "contact" },
] as const;

export const stats = [
  { label: "companies", value: "03" },
  { label: "projects shipped", value: "05" },
  { label: "coding professionally since", value: "2023", highlight: true },
] as const;

export const education = [
  {
    degree: "BSc in Computer Science and Engineering",
    school: "American International University-Bangladesh",
    period: "Jan 2019 — Dec 2022",
    result: "CGPA 3.63",
  },
  {
    degree: "Higher Secondary Certificate",
    school: "Chowmuhani Govt. S.A. College",
    period: "Jun 2016 — May 2018",
    result: "GPA 4.17",
  },
  {
    degree: "Secondary School Certificate",
    school: "Govt. Technical High School",
    period: "Jan 2014 — Mar 2016",
    result: "GPA 5.00",
  },
] as const;

