"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface DetailItem {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  bullets: string[];
  stack: string[];
  links?: { label: string; href: string }[];
}

const EXPERIENCE = [
  {
    id: "td",
    company: "TD Bank",
    role: "Data Engineer Intern",
    period: "Starting Jan 2027",
    logo: "/logos/td.png",
    logoAlt: "TD Bank logo",
    summary: "Incoming Winter 2027 intern in Toronto — data engineering & pipelines.",
  },
  {
    id: "norsco",
    company: "Norsco Consulting",
    sublabel: "EMA Nonprofit Technologies",
    role: "Full-Stack Developer",
    period: "May – Dec 2026",
    logo: "/logos/ema.jpg",
    logoAlt: "EMA Nonprofit Technologies logo",
    summary:
      "C#, Blazor, 100+ Azure Functions, PDF OCR pipeline (95% accuracy), 700+ tests.",
  },
];

const DETAILS: Record<string, DetailItem> = {
  td: {
    id: "td",
    kicker: "Experience · Starting Jan 2027",
    title: "TD Bank",
    subtitle: "Data Engineer Intern / Co-op — Toronto, ON",
    bullets: [
      "Incoming Data Engineer Intern/Co-op starting January 4, 2027.",
      "Focused on data pipelines, SQL/Python backends, and reliable engineering workflows.",
    ],
    stack: ["Python", "SQL", "Data Pipelines"],
  },
  norsco: {
    id: "norsco",
    kicker: "Experience · May – Dec 2026",
    title: "Norsco Consulting",
    subtitle: "EMA Nonprofit Technologies · Full-Stack Developer",
    bullets: [
      "Developed full-stack cloud features with C#, Blazor, and 100+ serverless Azure Functions.",
      "Engineered an automated PDF bank statement OCR pipeline (Tesseract + PDFium) at 95% accuracy.",
      "Built an interactive Blazor fee comparison tool with automated QuestPDF report generation.",
      "Implemented 15+ custom T-SQL stored procedures in SQL Server integrated with ADO.NET.",
      "Authored 700+ automated unit, integration, and component tests using xUnit and bUnit.",
    ],
    stack: ["C#", "Blazor", "Azure Functions", "SQL Server", "xUnit", "bUnit"],
  },
  jobtrace: {
    id: "jobtrace",
    kicker: "Project · Flagship",
    title: "JobTrace",
    subtitle: "Full-stack job application tracker + Chrome extension",
    bullets: [
      "Responsive dashboard with custom fields, combinable filters, instant multi-field search, and CSV import.",
      "Chrome extension autofills job details from live career pages, cutting manual logging time by 80% to under 5s.",
      "Secured per-user data with Supabase PostgreSQL Row-Level Security and local-first guest mode.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase",
    ],
    links: [
      { label: "Live site ↗", href: "https://job-trace-web.vercel.app/" },
      { label: "GitHub ↗", href: "https://github.com/SalmanLimbada/JobTrace" },
    ],
  },
};

export default function PortfolioContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = activeId ? DETAILS[activeId] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <main className="relative z-10 max-w-2xl mx-auto px-6 py-16 sm:py-20">
        {/* Header */}
        <header className="pb-10">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-slate-50">
                salman limbada
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <Image
                    src="/logos/otu.png"
                    alt="Ontario Tech University logo"
                    width={18}
                    height={18}
                    className="rounded-[3px] object-contain"
                  />
                  <span>CS @ Ontario Tech University</span>
                </span>
                <span className="text-slate-600">·</span>
                <span>Toronto, ON</span>
              </div>
            </div>

            <nav className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <a
                href="https://github.com/SalmanLimbada"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.96 10.96 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .31.2.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                <span>github</span>
              </a>
              <a
                href="https://www.linkedin.com/in/salman-limbada/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                </svg>
                <span>linkedin</span>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hover:text-sky-300 transition-colors"
              >
                resume
              </a>
              <a
                href="mailto:salmanlimbada86@gmail.com"
                className="hover:text-sky-300 transition-colors"
              >
                email
              </a>
            </nav>
          </div>
        </header>

        {/* 01 Experience */}
        <section className="py-9 border-t border-slate-800/80">
          <div className="font-mono text-[11px] uppercase tracking-widest text-sky-400 mb-6">
            01 — Experience
          </div>

          <div className="space-y-6">
            {EXPERIENCE.map((item) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                data-interactive
                onClick={() => setActiveId(item.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(item.id);
                  }
                }}
                className="group flex items-start gap-4 text-left focus:outline-none"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-900/90 border border-slate-700/70 overflow-hidden flex items-center justify-center shrink-0 mt-0.5">
                  <Image
                    src={item.logo}
                    alt={item.logoAlt}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div className="text-base font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
                      {item.role}{" "}
                      <span className="text-slate-500 font-normal">@</span>{" "}
                      {item.company}
                    </div>
                    <span className="font-mono text-xs text-slate-500 shrink-0">
                      {item.period}
                    </span>
                  </div>
                  {item.sublabel && (
                    <div className="text-xs text-slate-500 mt-0.5">
                      {item.sublabel}
                    </div>
                  )}
                  <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 Project (JobTrace) */}
        <section className="py-9 border-t border-slate-800/80">
          <div className="font-mono text-[11px] uppercase tracking-widest text-sky-400 mb-6">
            02 — Project
          </div>

          <div
            role="button"
            tabIndex={0}
            data-interactive
            onClick={() => setActiveId("jobtrace")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveId("jobtrace");
              }
            }}
            className="group flex items-start gap-4 text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-slate-900/90 border border-slate-700/70 overflow-hidden flex items-center justify-center shrink-0 mt-0.5 p-1">
              <Image
                src="/logos/jobtrace.svg"
                alt="JobTrace icon"
                width={28}
                height={28}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-base font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
                    JobTrace
                  </span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-sky-400/10 text-sky-300 border border-sky-400/20">
                    Next.js · TypeScript · Supabase
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs text-slate-400 shrink-0">
                  <a
                    href="https://job-trace-web.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="hover:text-sky-300 transition-colors"
                  >
                    live ↗
                  </a>
                  <a
                    href="https://github.com/SalmanLimbada/JobTrace"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="hover:text-sky-300 transition-colors"
                  >
                    github ↗
                  </a>
                </div>
              </div>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                Full-stack job tracker + Chrome extension cutting logging time by 80% (under 5s).
              </p>
            </div>
          </div>
        </section>

        {/* 03 Live GitHub Contributions */}
        <section className="py-9 border-t border-slate-800/80">
          <div className="font-mono text-[11px] uppercase tracking-widest text-sky-400 mb-5">
            03 — Contributions
          </div>
          {children}
        </section>

        {/* Footer */}
        <footer className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
          <a
            href="mailto:salmanlimbada86@gmail.com"
            className="hover:text-sky-300 transition-colors"
          >
            salmanlimbada86@gmail.com
          </a>
          <span>2026 © Salman Limbada</span>
        </footer>
      </main>

      {/* Slide-over detail drawer */}
      <div
        onClick={() => setActiveId(null)}
        className={`fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-[2px] transition-opacity duration-200 ${
          active ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!active}
      />
      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#0f172a]/95 border-l border-slate-700/70 p-7 overflow-y-auto shadow-2xl transition-transform duration-300 ${
          active ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!active}
      >
        {active && (
          <>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
                {active.kicker}
              </span>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="font-mono text-xs text-slate-400 hover:text-sky-300 px-2.5 py-1 rounded border border-slate-700 hover:border-sky-400/50 transition-colors"
              >
                ESC / Close
              </button>
            </div>
            <div className="mt-6 space-y-5">
              <div>
                <h2 className="text-2xl font-semibold text-slate-50">
                  {active.title}
                </h2>
                <p className="mt-1 text-sm text-sky-400">{active.subtitle}</p>
              </div>
              <ul className="space-y-3 text-sm text-slate-300 leading-relaxed list-disc pl-5">
                {active.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {active.links && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {active.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs px-3 py-1.5 rounded-md bg-sky-400/15 border border-sky-400/40 text-sky-200 hover:bg-sky-400/25 transition-colors"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
              <div className="pt-4 border-t border-slate-800">
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500 mb-2.5">
                  Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700 text-sky-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
