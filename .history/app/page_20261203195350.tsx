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
  ShieldCheck,
  Layers,
  Database,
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
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const stats = [
  { value: "1.5+", label: "Years building production software" },
  { value: "40+", label: "Production issues resolved" },
  { value: "15+", label: "REST endpoints designed" },
  { value: "SIH ’23", label: "National hackathon finalist" },
];

const principles = [
  {
    icon: ShieldCheck,
    title: "Secure by default",
    text: "JWT authentication and role-based access are part of the first design, not an afterthought.",
  },
  {
    icon: Layers,
    title: "Clean, maintainable code",
    text: "SOLID principles, design patterns and Clean Architecture in C#, so the next developer can read it easily.",
  },
  {
    icon: Database,
    title: "Fast, well-shaped data",
    text: "Normalized schemas, indexing and tuned queries and stored procedures keep applications responsive.",
  },
];

interface Project {
  title: string;
  status: string;
  featured?: boolean;
  summary: string;
  problem: string;
  highlights: string[];
  tech: string[];
  code?: string; // omit for private / company projects
  demo?: string; // add a live link when you have one
}

const projects: Project[] = [
  {
    title: "AI Blog Hub",
    status: "In development",
    featured: true,
    summary:
      "An AI-assisted blogging platform where writers draft, manage and polish content in one place, with SEO suggestions, summarization and grammar enhancement built in.",
    problem: "Writers juggle separate tools for drafting, SEO and editing.",
    highlights: [
      "15+ REST endpoints covering CRUD, search, filtering and engagement",
      "JWT authentication with Admin, Author and User roles",
      "OpenAI integration and an admin dashboard with activity metrics",
    ],
    tech: ["ASP.NET Core", "React.js", "SQL Server", "EF Core", "OpenAI API", "Swagger"],
    code: GITHUB, // TODO: replace with the repo URL, e.g. `${GITHUB}/ai-blog-hub`
  },
  {
    title: "Srijaan Defence Portal",
    status: "Completed",
    summary:
      "A procurement portal that brings vendors, products, defence platforms and supply orders into one managed system.",
    problem: "Procurement data is spread across many vendors and orders.",
    highlights: ["JWT and role-based access on every module", "Sync history dashboards with clear status tracking"],
    tech: ["React.js", "ASP.NET Core", "PostgreSQL", "JWT"],
    code: GITHUB, // TODO: repo URL
  },
  {
    title: "Contract Management System",
    status: "MDL internship",
    summary:
      "An internal app that takes contract employee passes through registration, renewal and approval in a single workflow.",
    problem: "Pass registration and renewals relied on manual follow-ups.",
    highlights: ["Dedicated modules for HR, Safety and Admin", "Automated approval workflow"],
    tech: ["React.js", "ASP.NET Core MVC", "SQL Server"],
    // No code link: built inside a company, so it is not public.
  },
  {
    title: "Attendance Viewer",
    status: "Completed",
    summary:
      "A full-stack attendance tracker with real-time updates, search and filters, backed by optimized queries.",
    problem: "Attendance records are only useful when they are quick to find.",
    highlights: ["Complete CRUD with search and filters", "Optimized EF Core queries"],
    tech: ["ASP.NET Core", "React.js", "SQL Server", "Bootstrap"],
    code: GITHUB, // TODO: repo URL
  },
  {
    title: "AI Video Dubbing",
    status: "SIH 2023 finalist",
    summary:
      "An offline system that translates English videos and dubs them into regional Indian languages using transformer models and text-to-speech.",
    problem: "Most video content is English-only, which excludes regional-language audiences.",
    highlights: ["Pipelined processing for performance", "Selected as a national finalist at Smart India Hackathon 2023"],
    tech: ["Python", "FastAPI", "Transformers", "TTS"],
    code: GITHUB, // TODO: repo URL
  },
];

const skills = [
  { group: "Backend", note: "The core of my work", items: ["C#", ".NET 8", "ASP.NET Core", "ASP.NET MVC", "Web API", "EF Core", "LINQ", "Dapper", "Middleware", "Dependency Injection", "Python", "FastAPI"] },
  { group: "Frontend", note: "Accessible, responsive interfaces", items: ["React.js", "Redux", "Hooks", "JavaScript (ES6+)", "jQuery", "Bootstrap", "HTML5", "CSS3", "WCAG Accessibility"] },
  { group: "Databases", note: "Reliable and fast", items: ["SQL Server", "PostgreSQL", "SQL", "Stored Procedures", "Indexing", "Query Optimization"] },
  { group: "APIs and security", note: "Designed to be safe", items: ["RESTful APIs", "Swagger / OpenAPI", "JWT", "OAuth 2.0", "RBAC", "Burp Suite"] },
  { group: "Daily tools", note: "How I ship", items: ["Git & GitHub", "Visual Studio", "VS Code", "Postman", "SSMS", "pgAdmin", "IIS", "Jira"] },
];

const experience = [
  {
    role: "Software Developer",
    company: "Netbeans Systems Limited",
    period: "Feb 2026 – Present",
    note: "Client project: Mazagon Dock Shipbuilders Limited website",
    points: [
      "Resolved 40+ production issues in C# and ASP.NET Core, improving stability and reducing downtime.",
      "Built and maintained RESTful APIs with Entity Framework Core for reliable data exchange between the website and backend.",
      "Optimized SQL Server queries and stored procedures for speed and reliability.",
      "Worked closely with stakeholders to deliver website updates on schedule.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Mazagon Dock Shipbuilders Limited",
    period: "Mar 2025 – Feb 2026",
    note: "",
    points: [
      "Ran WCAG accessibility audits and fixed 15+ UI issues across browsers.",
      "Built React.js modules for the Contract Management System.",
      "Implemented role-based access for the HR, Safety and Admin modules.",
      "Contributed backend features in C#, ASP.NET Core MVC and SQL Server within an Agile team.",
    ],
  },
];

const achievements = [
  { icon: Trophy, text: "Finalist, Smart India Hackathon 2023, for the AI video dubbing system" },
  { icon: Code2, text: "500+ problems solved on LeetCode and GeeksforGeeks, focused on data structures and algorithms" },
];

const education = [
  { degree: "B.E. Computer Engineering, 2025", school: "MCT’s Rajiv Gandhi Institute of Technology", score: "CGPA 7.89" },
  { degree: "Diploma in Computer Engineering, 2022", school: "Dr. Babasaheb Ambedkar Technological University", score: "CGPA 8.68" },
];

const contacts = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Phone, label: "Phone", value: PHONE_DISPLAY, href: PHONE_LINK },
  { icon: MapPin, label: "Based in", value: "Mumbai, Maharashtra", href: undefined },
];

/* -------------------------- SMALL PIECES ------------------------- */

function SectionHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-4 h-1 w-12 rounded-full bg-indigo-600" aria-hidden />
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
      <p className="mt-3 text-lg leading-relaxed text-slate-600">{sub}</p>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
      {children}
    </span>
  );
}

function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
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
              <a key={n.id} href={`#${n.id}`} onClick={navClick(n.id)} className={`block w-full rounded-md py-2 text-sm font-medium ${focusRing}`}>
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
                Open to new opportunities
              </Badge>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
                I build secure, reliable web applications.
              </h1>
              <p className="mt-3 text-xl font-semibold text-indigo-600">Sakshi Pabrekar · Full Stack .NET Developer</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                I work with ASP.NET Core, SQL Server and React.js. At Netbeans Systems I keep the Mazagon Dock
                Shipbuilders website running smoothly, and in my own time I build AI-powered products.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button type="button" size="lg" onClick={() => go("projects")} className="bg-indigo-600 hover:bg-indigo-700">
                  See my projects
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={RESUME} download="Sakshi_Pabrekar_Resume.pdf">
                    <Download className="mr-2 h-4 w-4" /> Download resume
                  </a>
                </Button>
                <Button type="button" size="lg" variant="ghost" onClick={() => go("contact")}>
                  Contact me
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
                <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-3xl font-bold text-indigo-600">{s.value}</div>
                  <div className="mt-1 text-sm leading-snug text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading title="About me" sub="The kind of engineer I am and how I like to work." />
            <div className="grid gap-12 md:grid-cols-2">
              <div className="space-y-5 text-lg leading-relaxed">
                <p>
                  I’m a full stack developer with 1.5+ years of experience in C#, ASP.NET Core, SQL Server and React.js. I
                  enjoy the whole path from a database table to a screen that people actually use.
                </p>
                <p>
                  My time at Mazagon Dock Shipbuilders taught me what software looks like when real people depend on it:
                  accessibility has to be right, access has to be controlled by role, and production issues get fixed fast.
                </p>
                <p>I’m now learning Azure, Docker, CI/CD and microservices, and exploring how AI can make products more capable.</p>
              </div>
              <div className="grid gap-4">
                {principles.map((c) => (
                  <div key={c.title} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <c.icon aria-hidden className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-900">{c.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-16 bg-slate-50 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading title="Projects" sub="Each one started with a real problem. Here is what I built to solve it." />
            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map((p) => (
                <article
                  key={p.title}
                  className={`flex flex-col rounded-2xl border bg-white p-7 transition-shadow hover:shadow-lg ${
                    p.featured ? "border-indigo-300 lg:col-span-2" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-slate-900">{p.title}</h3>
                    <Badge variant="outline" className="shrink-0 text-xs">
                      {p.status}
                    </Badge>
                  </div>
                  <p className="mt-3 leading-relaxed text-slate-600">{p.summary}</p>
                  <p className="mt-3 text-sm text-slate-500">
                    <span className="font-semibold text-slate-700">The problem: </span>
                    {p.problem}
                  </p>
                  <BulletList items={p.highlights} className="mt-4 space-y-2 text-sm text-slate-600" />
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  {(p.code || p.demo) && (
                    <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm font-semibold text-indigo-600">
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

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading title="Skills" sub="The tools I use to design, build and ship." />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <div key={s.group} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                  <h3 className="font-semibold text-slate-900">{s.group}</h3>
                  <p className="mb-4 text-sm text-slate-500">{s.note}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <Tag key={i}>{i}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-16 bg-slate-50 py-24">
          <div className="mx-auto max-w-4xl px-5">
            <SectionHeading title="Experience" sub="Where I have worked and what I have delivered." />
            <ol className="relative space-y-10 border-l-2 border-indigo-200 pl-8">
              {experience.map((e) => (
                <li key={`${e.company}-${e.role}`} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white"
                  >
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{e.role}</h3>
                      <span className="text-sm font-medium text-indigo-600">{e.period}</span>
                    </div>
                    <p className="font-medium text-slate-700">{e.company}</p>
                    {e.note && <p className="text-sm text-slate-500">{e.note}</p>}
                    <BulletList items={e.points} className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600" />
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-16 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                  <Trophy aria-hidden className="h-5 w-5 text-amber-500" /> Achievements
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed">
                  {achievements.map((a) => (
                    <li key={a.text} className="flex items-start gap-3">
                      <a.icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      {a.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                  <GraduationCap aria-hidden className="h-5 w-5 text-indigo-600" /> Education
                </h3>
                <ul className="space-y-4 text-sm">
                  {education.map((ed) => (
                    <li key={ed.degree}>
                      <p className="font-medium text-slate-900">{ed.degree}</p>
                      <p className="text-slate-500">{ed.school}</p>
                      <p className="text-slate-500">{ed.score}</p>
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
            <h2 className="text-3xl font-bold md:text-4xl">Let’s build something together</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              I’m looking for .NET and full stack roles. If you have a project, a role or a question, I’d be glad to hear from you.
            </p>

            <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
              {contacts.map((c) => {
                const inner = (
                  <>
                    <c.icon aria-hidden className="mb-3 h-5 w-5 text-indigo-300" />
                    <p className="text-xs text-slate-400">{c.label}</p>
                    <p className="mt-1 break-words text-sm font-medium">{c.value}</p>
                  </>
                );
                const cls = "rounded-2xl border border-slate-700 bg-slate-800/60 p-5 transition-colors";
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
                  <Mail className="mr-2 h-4 w-4" /> Send an email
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

            <p className="mt-16 text-sm text-slate-400">© {new Date().getFullYear()} Sakshi Pabrekar</p>
          </div>
        </section>
      </main>
    </div>
  );
}