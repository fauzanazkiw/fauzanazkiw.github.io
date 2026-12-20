// Every fact on the site comes from the CV (public/resume.pdf).
// Don't add claims here that aren't in that file.
import { href } from "../lib/base";

export const profile = {
  name: "Azki Fauzan Firdaus",
  handle: "azkiff23",
  short: "Azki",
  monogram: "af",
  title: "Backend Engineer",
  tagline:
    "I build Backend with Go and Laravel, design databases, and ship with Docker and CI/CD.",
  bio: "Computer Science graduate from Universitas Putra Bangsa with internship experience as a Backend Web Developer at PT Pilihanmu Indonesia Jaya. Experienced in building backends with PHP (Laravel) and Go and managing PostgreSQL and MySQL. Skilled in Docker, Git and Linux, with strong analytical and teamwork abilities. Interested in Backend Development and DevOps.",
  company: {
    name: "Open to work",
    url: "https://www.linkedin.com/in/azkifauzan",
  },
  city: "Kebumen, Indonesia",
  timezone: "Asia/Jakarta",
  tzLabel: "WIB",
  email: "azkiff23@gmail.com",
  phone: "+62 895-3233-68030",
  github: "fauzanazkiw",
  portfolio: "https://fauzanazkiw.github.io/portfolio/",
  workModes: "on-site, hybrid or remote · WIB (UTC+7)",
};

export type Link = {
  label: string;
  href: string;
  icon: string;
  brand?: string;
};
export const links: Link[] = [
  {
    label: "GitHub",
    href: "https://github.com/fauzanazkiw",
    icon: "github",
    brand: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/azkifauzan",
    icon: "linkedin",
    brand: "linkedin",
  },
  { label: "Resume", href: href("/resume.pdf"), icon: "file" },
];

export const education = {
  school: "Universitas Putra Bangsa",
  degree: "Bachelor of Computer Science (S.Kom)",
  years: "2022 – 2026",
  cgpa: "3.50",
};

// Icons live in src/assets/brands/. One keycap per tool on the stack.
export const stackIcons = [
  { label: "Go", icon: "go" },
  { label: "Laravel", icon: "laravel" },
  { label: "PHP", icon: "php" },
  { label: "PostgreSQL", icon: "postgresql" },
  { label: "MySQL", icon: "mysql" },
  { label: "Docker", icon: "docker" },
  { label: "Git", icon: "git" },
  { label: "GitHub Actions", icon: "github-actions" },
  { label: "Linux", icon: "linux" },
  { label: "n8n", icon: "n8n" },
  { label: "Svelte", icon: "svelte" },
  { label: "Node.js", icon: "nodedotjs" },
  { label: "HTML", icon: "html" },
  { label: "CSS", icon: "css" },
  { label: "JavaScript", icon: "javascript" },
];

// "Before you hire me" chips. Only questions with confirmed answers.
export const questions = [
  {
    q: "Why backend?",
    a: "I like the parts users never see but always feel: data that stays correct, access control and releases that don’t break. My path went from Laravel and PostgreSQL to Go and CI/CD.",
  },
  {
    q: "Where can you work?",
    a: "Indonesia. On-site, hybrid or remote all work for me.",
  },
  {
    q: "What are you building now?",
    a: "A personal finance REST API in Go (Gin) and PostgreSQL with Clean Architecture, JWT access and refresh tokens, and middleware guarding the sensitive endpoints.",
  },
];

export type Status = "pilot" | "released" | "withdrawn" | "appexchange";
export const statusLabel: Record<
  Status,
  { text: string; short?: string; tone: "ok" | "pilot" | "past" }
> = {
  pilot: { text: "In pilot", tone: "pilot" },
  released: { text: "Released", tone: "ok" },
  appexchange: { text: "On AppExchange", tone: "ok" },
  withdrawn: {
    text: "Released, later withdrawn",
    short: "Withdrawn",
    tone: "past",
  },
};

// Inline mentions in the About paragraph that open a preview card.
export const previews = {
  finance: {
    title: "Backend Finance API",
    line: "Personal project. A personal finance REST API in Go (Gin) and PostgreSQL with Clean Architecture and JWT access and refresh tokens.",
    href: href("/work/backend-finance-api"),
    status: "released" as Status,
  },
  chatbot: {
    title: "RAG WhatsApp Chatbot",
    line: "Final-year research. An n8n workflow linking the WhatsApp Business API, a vector database and an LLM: 95% accuracy across 15 scenarios.",
    href: href("/work/rag-whatsapp-chatbot"),
    status: "released" as Status,
  },
  pilih: {
    title: "Pilih Jurusan REST API",
    line: "Internship project. 8+ Laravel endpoints, PostgreSQL, Docker and GitHub Actions CI/CD for a study program selection website.",
    href: href("/work/pilih-jurusan-api"),
    status: "released" as Status,
  },
  bookshelf: {
    title: "Bookshelf API",
    line: "Dicoding class project. A Bookshelf API in Node.js (Hapi) with automated tests in Postman.",
    href: href("/work/bookshelf-api"),
    status: "released" as Status,
  },
};

export const experience = {
  company: "PT Pilihanmu Indonesia Jaya",
  role: "Backend Web Developer Intern",
  dates: "Sep – Dec 2024",
  tldr: "Developed and maintained 8+ RESTful API endpoints with Laravel for a web Piih Jurusan. Designed an ERD with 6+ entities in PostgreSQL, containerised the development environment with Docker, Dockerfile and Nginx, and automated testing and deployment with GitHub Actions CI/CD.",
  long: [
    {
      when: "Sep 2024",
      text: "Joined as a Backend Web Developer Intern. Developed and maintained 8+ RESTful API endpoints using Laravel for a study program selection website.",
    },
    {
      when: "Oct 2024",
      text: "Designed an ERD with 6+ entities and implemented it using PostgreSQL, Eloquent ORM and migrations. Set up a container-based development environment with Docker, Dockerfile and Nginx.",
    },
    {
      when: "Nov – Dec 2024",
      text: "Automated testing and deployment with GitHub Actions CI/CD, reducing manual deployment. Maintained code quality through Git Flow, regular code reviews and Composer dependency management.",
    },
  ],
};

export const certifications = [
  {
    name: "Building REST APIs with Go",
    issuer: "Hacktiv8 · Technical Workshop",
    date: "Nov 2026",
    note: "Built a REST API with Go (Echo, GORM) and PostgreSQL with middleware and JWT authentication. Generated API docs with Swagger and load tested with k6.",
  },
  {
    name: "Go Fundamentals: Simple Fast Programs for Beginners",
    issuer: "Cursa",
    date: "Oct 2026",
    note: "Go basics, error handling, unit testing, benchmarking, and concurrency with goroutines and channels.",
  },
  {
    name: "Belajar Membuat Aplikasi Back-end untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "Jun 2024",
    note: "Built the Bookshelf API with Node.js (Hapi) and created automated tests with Postman.",
  },
  {
    name: "MSIB Batch 7 – Back-end Web Developer Intern",
    issuer: "Dicoding Indonesia",
    date: "2024",
    note: "Certified internship programme, plus Capstone Project. Certificate",
    href: "https://drive.google.com/drive/folders/1xIOGYskdxCYnmL2iHMeyq7Bipegwo954?usp=sharing",
  },
];

export const stack = [
  "Go",
  "Laravel",
  "PHP",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "Git",
  "GitHub Actions",
  "Linux",
  "n8n",
  "Svelte",
  "Node.js",
  "HTML",
  "CSS",
  "JavaScript",
];
