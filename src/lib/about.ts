export interface Milestone {
  year: string;
  title: string;
  subtitle: string;
  key: string;
  chips: string[];
  link?: { text: string; href: string };
}

export interface Principle {
  key: string;
  title: string;
  more: string;
}

export interface FocusArea {
  title: string;
  status: string;
  detail: string;
}

export interface TechNode {
  name: string;
  group: string;
  x: number;
  y: number;
  logo: string | null;
  text: string;
}

export const MILESTONES: Milestone[] = [
  {
    year: "2020–2022",
    title: "IT in Mobile App and Web Development",
    subtitle: "Senior High School, Grade 11–12.",
    key: "STI FAIRVIEW",
    chips: ["2020–2022", "Senior high school"],
  },
  {
    year: "2022–2024",
    title: "Associate in Computer Technology",
    subtitle: "Two-year college program.",
    key: "STI SAN JOSE DEL MONTE",
    chips: ["2022–2024", "College"],
    link: {
      text: "Related OJT project: Student Clearance Monitor →",
      href: "/projects/student-clearance-monitor",
    },
  },
  {
    year: "Professional Development",
    title: "Frontend and Full-Stack Development",
    subtitle:
      "Focus on modern web development, responsive interfaces, databases, and production-ready applications.",
    key: "ONGOING FOCUS",
    chips: ["Responsive interfaces", "Databases", "Production-ready apps"],
  },
];

export const PRINCIPLES: Principle[] = [
  {
    key: "01",
    title: "User First",
    more: "I believe interfaces should be intuitive, accessible, and easy to use.",
  },
  {
    key: "02",
    title: "Clean Engineering",
    more: "I prioritize maintainable code, reusable components, and structured development.",
  },
  {
    key: "03",
    title: "Performance Matters",
    more: "I focus on responsive layouts, optimized rendering, and efficient applications.",
  },
  {
    key: "04",
    title: "Continuous Learning",
    more: "I continuously explore modern technologies and improve my development workflow.",
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: "React and Next.js development",
    status: "Current focus",
    detail: "Building full-stack features with React and Next.js.",
  },
  {
    title: "TypeScript architecture",
    status: "Exploring",
    detail: "Structuring types and modules so code stays maintainable.",
  },
  {
    title: "Supabase and PostgreSQL",
    status: "Current focus",
    detail: "Working with data and authentication on Supabase and Postgres.",
  },
  {
    title: "Full-stack application development",
    status: "Current focus",
    detail: "Connecting interface, data, and deployment into one application.",
  },
  {
    title: "UI/UX refinement",
    status: "Refining",
    detail: "Clear hierarchy, consistent spacing, and interactions people expect.",
  },
  {
    title: "Performance and code quality",
    status: "Refining",
    detail: "Refining how I ship production-ready frontend work.",
  },
];

export const TECH_NODES: TechNode[] = [
  { name: "HTML5", group: "frontend", x: 11, y: 9, logo: "Html5", text: "Semantic markup language used as the foundation for all web applications." },
  { name: "CSS3", group: "frontend", x: 33, y: 8, logo: "css", text: "Styling language used for layout, animation, and responsive design systems." },
  { name: "JavaScript", group: "frontend", x: 11, y: 26, logo: "JavaScript", text: "Programming language for interactive web interfaces and client-side logic." },
  { name: "TypeScript", group: "frontend", x: 39, y: 20, logo: "Typescript", text: "Typed superset of JavaScript used for robust, maintainable codebases." },
  { name: "React", group: "frontend", x: 12, y: 43, logo: "React", text: "JavaScript library for building component-based user interfaces with a reactive state model." },
  { name: "Next.js", group: "frontend", x: 34, y: 37, logo: "Nextjs", text: "React framework with server-side rendering, routing, and optimized builds." },
  { name: "Tailwind CSS", group: "styling", x: 65, y: 9, logo: "Tailwind", text: "Utility-first CSS framework used for rapid, consistent interface design and responsive layouts." },
  { name: "MUI", group: "styling", x: 89, y: 22, logo: null, text: "Component library providing pre-built, accessible React UI components." },
  { name: "Responsive Design", group: "styling", x: 69, y: 38, logo: null, text: "Approach to building interfaces that adapt to any screen size or device." },
  { name: "Supabase", group: "backend", x: 60, y: 62, logo: "Supabase", text: "Open-source backend-as-a-service providing PostgreSQL database, authentication, and real-time APIs." },
  { name: "PostgreSQL", group: "backend", x: 87, y: 60, logo: "Postgresql", text: "Relational database management system used for structured data storage." },
  { name: "AWS DynamoDB", group: "backend", x: 60, y: 92, logo: null, text: "NoSQL database service providing fast, scalable key-value storage." },
  { name: "NoSQL", group: "backend", x: 90, y: 77, logo: null, text: "Non-relational data storage model for flexible, scalable data handling." },
  { name: "Docker", group: "backend", x: 83, y: 91, logo: null, text: "Containerization platform for packaging and deploying applications consistently." },
  { name: "Terraform", group: "backend", x: 55, y: 78, logo: null, text: "Infrastructure-as-code tool for provisioning and managing cloud resources." },
  { name: "Figma", group: "design", x: 13, y: 65, logo: "figma", text: "Design tool used for UI/UX design and prototyping." },
  { name: "Photoshop", group: "design", x: 27, y: 90, logo: "Photoshop", text: "Image editing software used for design asset preparation." },
];

export const TECH_GROUPS = [
  { id: "frontend", label: "Frontend", at: [24, 24] },
  { id: "styling", label: "Styling", at: [76, 22] },
  { id: "backend", label: "Backend & Data", at: [73, 74] },
  { id: "design", label: "Design Tools", at: [24, 76] },
] as const;

export function techNodeByName(name: string): TechNode | undefined {
  return TECH_NODES.find((n) => n.name === name);
}
