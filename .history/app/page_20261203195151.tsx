"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Download,
  ArrowUpRight,
  Menu,
  X,
  Briefcase,
  GraduationCap,
  Trophy,
  Code2,
} from "lucide-react";

/* ------------------------------ DATA ------------------------------ */

const GITHUB = "https://github.com/sakshipabrekar";
const LINKEDIN = "https://www.linkedin.com/in/sakshi-pabrekar-b53b1422b";
const EMAIL = "pabrekarsakshi08@gmail.com";
const PHONE_DISPLAY = "+91 8369907194";
const PHONE_LINK = "tel:+918369907194";
const RESUME = "/sakshi_pabrekar_software_developer.pdf";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";

const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const stats = [
  { value: "1.5+", label: "Years experience" },
  { value: "40+", label: "Production issues resolved" },
  { value: "15+", label: "REST endpoints built" },
  { value: "SIH ’23", label: "National finalist" },
];

const skills = [
  { group: "Languages", items: ["C#", "JavaScript (ES6+)", "Python", "SQL", "HTML5", "CSS3"] },
  {
    group: "Backend",
    items: [".NET 8", "ASP.NET Core", "ASP.NET MVC", "Web API", "EF Core", "LINQ", "Dapper", "Middleware", "Dependency Injection", "FastAPI"],
  },
  { group: "Frontend", items: ["React.js", "Redux", "Hooks", "jQuery", "Bootstrap", "WCAG Accessibility"] },
  { group: "Databases", items: ["SQL Server", "PostgreSQL", "Stored Procedures", "Indexing", "Query Optimization"] },
  { group: "API & Security", items: ["RESTful APIs", "Swagger / OpenAPI", "JWT", "OAuth 2.0", "RBAC", "Burp Suite"] },
  { group: "Tools", items: ["Git & GitHub", "Visual Studio", "VS Code", "Postman", "SSMS", "pgAdmin", "IIS", "Jira"] },
];

const coreCS = [
  {
    title: "OOP & Design",
    text: "Encapsulation, abstraction, inheritance and polymorphism. SOLID principles, design patterns and Clean Architecture in C#.",
  },
  {
    title: "Data Structures & Algorithms",
    text: "Arrays, linked lists, stacks, queues, trees, graphs and hashing. Sorting, searching, recursion, DP and Big-O analysis.",
  },
  {
    title: "System Design",
    text: "REST API design, auth with JWT/RBAC, database normalization and indexing. Learning caching, scaling and microservices.",
  },
];

interface Project {
  title: string;
  status: string;
  featured?: boolean;
  description: string;
  points: string[];
  tech: string[];
  code?: string; // omit for private / company projects
  demo?: string; // add a live link when you have one
}

const projects: Project[] = [
  {
    title: "AI Blog Hub",
    status: "In development",
    featured: true,
    description:
      "AI-powered blogging platform where writers create, manage and optimize content with AI-assisted drafting, SEO suggestions, summarization and grammar enhancement.",
    points: [
      "15+ REST endpoints for CRUD, search, filtering and engagement",
      "JWT authentication with RBAC for Admin, Author and User roles",
      "OpenAI integration and an admin dashboard with activity metrics",
    ],
    tech: ["ASP.NET Core", "React.js", "SQL Server", "EF Core", "OpenAI API", "Swagger"],
    code: GITHUB, // TODO: replace with the repo URL, e.g. `${GITHUB}/ai-blog-hub`
  },
  {
    title: "Srijaan Defence Portal",
    status: "Completed",
    description: "Defence procurement portal managing vendors, products, defence platforms and supply orders.",
    points: ["JWT + RBAC on every module", "Sync history dashboards with status tracking"],
    tech: ["React.js", "ASP.NET Core", "PostgreSQL", "JWT"],
    code: GITHUB, // TODO: repo URL
  },
  {
    title: "Contract Management System",
    status: "MDL Internship",
    description: "Enterprise app for contract employee pass registration, renewal and approval workflows.",
    points: ["Role-based modules for HR, Safety and Admin", "Approval workflow automation"],
    tech: ["React.js", "ASP.NET Core MVC", "SQL Server"],
    // No code link: built inside a company, so it is not public.
  },
  {
    title: "Attendance Viewer",
    status: "Completed",
    description: "Full-stack attendance tracking with real-time updates, filtering and efficient data management.",
    points: ["CRUD with search and filters", "Optimized EF Core queries"],
    tech: ["ASP.NET Core", "React.js", "SQL Server", "Bootstrap"],
    code: GITHUB, // TODO: repo URL
  },
  {
    title: "AI Video Dubbing",
    status: "SIH 2023 Finalist",
    description:
      "Offline Python/FastAPI system that translates and dubs English videos into regional Indian languages using transformers and TTS.",
    points: ["Pipelined processing for performance", "Smart India Hackathon 2023 finalist"],
    tech: ["Python", "FastAPI", "Transformers", "TTS"],
    code: GITHUB, // TODO: repo URL
  },
];

const experience = [
  {
    role: "Software Developer",
    company: "Netbeans Systems Limited",
    period: "Feb 2026 – Present",
    note: "Client: Mazagon Dock Shipbuilders Limited (MDL) website",
    points: [
      "Resolved 40+ production issues with C# and ASP.NET Core, improving stability and reducing downtime.",
      "Built and maintained RESTful APIs with Entity Framework Core for reliable website–backend data exchange.",
      "Optimized SQL Server queries and stored procedures for speed and reliability.",
      "Worked with stakeholders to ship website updates on time.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Mazagon Dock Shipbuilders Limited (MDL)",
    period: "Mar 2025 – Feb 2026",
    note: "",
    points: [
      "Ran WCAG accessibility audits and fixed 15+ UI issues across browsers.",
      "Built React.js modules for the Contract Management System.",
      "Implemented RBAC for three modules: HR, Safety and Admin.",
      "Contributed backend features in C#, ASP.NET Core MVC and SQL Server in an Agile team.",
    ],
  },
];

const achievements = [
  { icon: Trophy, text: "Finalist, Smart India Hackathon 2023 (AI video dubbing)" },
  { icon: Code2, text: "Solved 500+ problems on LeetCode and GFG (DSA focused)" },
];

const education = [
  {
    degree: "B.E. Computer Engineering, 2025",
    school: "MCT’s Rajiv Gandhi Institute of Technology · CGPA 7.89",
  },
  {
    degree: "Diploma in Computer Engineering, 2022",
    school: "Dr. Babasaheb Ambedkar Technological University · CGPA 8.68",
  },
];

const contacts = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Phone, label: "Phone", value: PHONE_DISPLAY, href: PHONE_LINK },
  { icon: MapPin, label: "Location", value: "Mumbai, Maharashtra", href: undefined },
];

/* -------------------------- SMALL PIECES ------------------------- */

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700">
      {children}
    </span>
  );
}

function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------- PAGE ----------------------------- */

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Let keyboard users close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setOpen(false);
  };

  // Real links (so they work without JS and can open in a new tab) with smooth scrolling on top.
  const navClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    go(id);
  };

  return (
    <div className="min-h-screen bg-white text-slate-700 antialiased">
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-white px-4 py-2 font-medium text-indigo-700 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      {/* NAV */}
      <header className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#home" onClick={navClick("home")} className={`rounded-md text-lg font-bold text-slate-900 ${focusRing}`}>
            Sakshi Pabrekar<span className="text-indigo-600">.</span>
          </a>
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={navClick(n.id)}
                aria-current={active === n.id ? "true" : undefined}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${focusRing} ${
                  active === n.id ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-slate-200 bg-white px-5 py-3 md:hidden">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={navClick(n.id)}
                className={`block w-full rounded-md py-2 text-left text-sm font-medium ${focusRing}`}
              >
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
        {/* HERO */}
        <section id="home" className="scroll-mt-16 bg-gradient-to-b from-indigo-50/70 to-white pt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-5">
            <div className="md:col-span-3">
              <Badge className="mb-5 border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
                <span aria-hidden className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />
                Open to opportunities
              </Badge>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
                Hi, I’m Sakshi Pabrekar
                <br />
                <span className="text-indigo-600">Full Stack .NET Developer.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                I build secure, scalable web applications with ASP.NET Core, Web API, SQL Server and React.js. Currently a
                Software Developer at Netbeans Systems, working on the Mazagon Dock Shipbuilders website.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button type="button" size="lg" onClick={() => go("projects")} className="bg-indigo-600 hover:bg-indigo-700">
                  View my work
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={RESUME} download="Sakshi_Pabrekar_Resume.pdf">
                    <Download className="mr-2 h-4 w-4" /> Download resume
                  </a>
                </Button>
                <Button type="button" size="lg" variant="ghost" onClick={() => go("contact")}>
                  Get in touch
                </Button>
              </div>
              <div className="mt-8 flex gap-2 text-slate-500">
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className={`rounded-md p-2 hover:text-slate-900 ${focusRing}`}>
                  <Github className="h-5 w-5" />
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className={`rounded-md p-2 hover:text-slate-900 ${focusRing}`}>
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href={`mailto:${EMAIL}`} aria-label="Email" className={`rounded-md p-2 hover:text-slate-900 ${focusRing}`}>
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:col-span-2">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-indigo-600">{s.value}</div>
                  <div className="mt-1 text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading eyebrow="About" title="Engineer who ships reliable software" />
            <div className="grid gap-10 md:grid-cols-2">
              <div className="space-y-5 leading-relaxed">
                <p>
                  I’m a Full Stack .NET Developer with 1.5+ years of experience in C#, ASP.NET Core, Web API, SQL Server
                  and React.js. I focus on secure REST APIs with Entity Framework Core, JWT authentication and RBAC, and on
                  responsive interfaces that are easy to maintain.
                </p>
                <p>
                  At Mazagon Dock Shipbuilders Limited I worked on accessibility compliance, role-based modules and
                  production issue resolution. I enjoy problem solving, clean architecture and learning cloud and AI
                  integration to build more capable products.
                </p>
              </div>
              <div className="grid gap-4">
                {coreCS.map((c) => (
                  <div key={c.title} className="rounded-xl border border-slate-200 p-5">
                    <h3 className="font-semibold text-slate-900">{c.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-16 bg-slate-50 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading eyebrow="Skills" title="Tools I work with" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <div key={s.group} className="rounded-xl border border-slate-200 bg-white p-6">
                  <h3 className="mb-4 font-semibold text-slate-900">{s.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <Tag key={i}>{i}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-slate-500">Currently learning: Azure, Docker, CI/CD and microservices.</p>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading eyebrow="Projects" title="Selected work" />
            <div className="grid gap-6 lg:grid-cols-3">
              {projects.map((p) => (
                <article
                  key={p.title}
                  className={`flex flex-col rounded-xl border p-6 transition-shadow hover:shadow-lg ${
                    p.featured ? "border-indigo-200 bg-indigo-50/40 lg:col-span-2" : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-slate-900">{p.title}</h3>
                    <Badge variant="outline" className="shrink-0 text-xs">
                      {p.status}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.description}</p>
                  <BulletList items={p.points} className="mt-4 space-y-1.5 text-sm text-slate-600" />
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  {(p.code || p.demo) && (
                    <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm font-semibold text-indigo-600">
                      {p.code && (
                        <a
                          href={p.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${p.title} code on GitHub (opens in a new tab)`}
                          className={`inline-flex items-center gap-1 rounded-md hover:text-indigo-800 ${focusRing}`}
                        >
                          <Github className="h-4 w-4" /> View code <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${p.title} live demo (opens in a new tab)`}
                          className={`inline-flex items-center gap-1 rounded-md hover:text-indigo-800 ${focusRing}`}
                        >
                          Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-16 bg-slate-50 py-24">
          <div className="mx-auto max-w-4xl px-5">
            <SectionHeading eyebrow="Experience" title="Where I’ve worked" />
            <div className="relative space-y-10 border-l-2 border-indigo-200 pl-8">
              {experience.map((e) => (
                <div key={`${e.company}-${e.role}`} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white"
                  >
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{e.role}</h3>
                      <span className="text-sm font-medium text-indigo-600">{e.period}</span>
                    </div>
                    <p className="font-medium text-slate-700">{e.company}</p>
                    {e.note && <p className="text-sm text-slate-500">{e.note}</p>}
                    <BulletList items={e.points} className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                  <Trophy aria-hidden className="h-5 w-5 text-amber-500" /> Achievements
                </h3>
                <ul className="space-y-3 text-sm">
                  {achievements.map((a) => (
                    <li key={a.text} className="flex items-start gap-3">
                      <a.icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      {a.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                  <GraduationCap aria-hidden className="h-5 w-5 text-indigo-600" /> Education
                </h3>
                <ul className="space-y-3 text-sm">
                  {education.map((ed) => (
                    <li key={ed.degree}>
                      <p className="font-medium text-slate-900">{ed.degree}</p>
                      <p className="text-slate-500">{ed.school}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-16 bg-slate-900 py-24 text-white">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">Contact</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Let’s build something together</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              I’m open to .NET and full stack opportunities, interesting projects, or just a chat about technology.
            </p>

            <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
              {contacts.map((c) => {
                const inner = (
                  <>
                    <c.icon aria-hidden className="mb-3 h-5 w-5 text-indigo-300" />
                    <p className="text-xs uppercase tracking-wide text-slate-400">{c.label}</p>
                    <p className="mt-1 break-words text-sm font-medium">{c.value}</p>
                  </>
                );
                const cls = "rounded-xl border border-slate-700 bg-slate-800/60 p-5 transition-colors";
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    className={`${cls} hover:border-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-300`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className={cls}>
                    {inner}
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button asChild className="bg-indigo-500 hover:bg-indigo-400">
                <a href={`mailto:${EMAIL}`}>
                  <Mail className="mr-2 h-4 w-4" /> Say hello
                </a>
              </Button>
              <Button asChild variant="outline" className="border-slate-600 bg-transparent text-white hover:bg-slate-800 hover:text-white">
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline" className="border-slate-600 bg-transparent text-white hover:bg-slate-800 hover:text-white">
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </a>
              </Button>
            </div>

            <p className="mt-16 text-sm text-slate-400">© {new Date().getFullYear()} Sakshi Pabrekar. All rights reserved.</p>
          </div>
        </section>
      </main>
    </div>
  );
}