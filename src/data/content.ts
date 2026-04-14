export const bio = {
  name: "Thomas W",
  title: "Software Engineer",
  summary:
    "Hey there! I'm Thomas — a passionate software engineer who loves building elegant solutions to interesting problems. " +
    "I enjoy working across the full stack, exploring new technologies, and contributing to projects that make a real difference. " +
    "When I'm not coding I can usually be found hiking, reading, or tinkering with side projects.",
  email: "hello@example.com",
  github: "https://github.com/th0mas-w",
};

export interface Project {
  id: number;
  name: string;
  description: string;
  techStack: string[];
  url?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Personal Portfolio",
    description:
      "This site! A React + TypeScript application built with Vite and deployed on GitHub Pages, showcasing my projects, career, and education.",
    techStack: ["React", "TypeScript", "Vite", "CSS"],
    repo: "https://github.com/th0mas-w/th0mas-w.github.io",
  },
  {
    id: 2,
    name: "Project Alpha",
    description:
      "A full-stack web application providing real-time data visualisation for IoT sensor networks, featuring a REST API back end and interactive dashboards.",
    techStack: ["Node.js", "React", "PostgreSQL", "WebSockets"],
  },
  {
    id: 3,
    name: "Project Beta",
    description:
      "An open-source CLI tool that automates repetitive development tasks, with plugin support and a rich configuration system.",
    techStack: ["Python", "Click", "Docker"],
  },
];

export interface CareerEntry {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export const career: CareerEntry[] = [
  {
    id: 1,
    role: "Software Engineer",
    company: "Tech Company Ltd",
    period: "2023 – Present",
    location: "London, UK",
    highlights: [
      "Designed and delivered microservices handling 10 k+ requests per second.",
      "Led migration of legacy monolith to a cloud-native architecture on AWS.",
      "Mentored two junior engineers through code reviews and pair-programming sessions.",
    ],
  },
  {
    id: 2,
    role: "Junior Developer",
    company: "Startup Co",
    period: "2021 – 2023",
    location: "Remote",
    highlights: [
      "Built and maintained customer-facing React applications.",
      "Implemented CI/CD pipelines with GitHub Actions, cutting deployment time by 40 %.",
      "Contributed to an agile team, participating in sprint planning and retrospectives.",
    ],
  },
];

export interface EducationEntry {
  id: number;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  details: string[];
}

export const education: EducationEntry[] = [
  {
    id: 1,
    degree: "BSc Computer Science",
    institution: "University of Example",
    period: "2018 – 2021",
    grade: "First Class Honours",
    details: [
      "Dissertation: Efficient graph algorithms for real-time route optimisation.",
      "Relevant modules: Data Structures, Operating Systems, Machine Learning, Distributed Systems.",
      "Led the university's coding society, growing membership by 60 %.",
    ],
  },
  {
    id: 2,
    degree: "A-Levels",
    institution: "Example Sixth Form College",
    period: "2016 – 2018",
    details: [
      "Mathematics (A*), Computer Science (A*), Physics (A).",
    ],
  },
];
