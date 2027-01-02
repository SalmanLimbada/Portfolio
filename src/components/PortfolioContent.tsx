"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const EMAIL = "salmanlimbada86@gmail.com";

const EXPERIENCE = [
  {
    company: "TD Bank",
    role: "Data Engineer Intern",
    period: "Starting Jan 2027",
    logo: "/logos/td.png",
    logoAlt: "TD Bank logo",
    summary: "Incoming Winter 2027 intern in Toronto — data engineering & pipelines.",
  },
  {
    company: "EMA Nonprofit Technologies",
    role: "Full-Stack Developer",
    period: "May – Dec 2026",
    logo: "/logos/ema.jpg",
    logoAlt: "EMA Nonprofit Technologies logo",
    summary:
      "Full-stack cloud web app, PDF OCR pipeline, and SQL automation — C#, Blazor, Azure.",
  },
];

const PROJECTS = [
  {
    name: "JobTrace",
    logo: "/logos/jobtrace.svg",
    logoAlt: "JobTrace logo",
    live: "https://job-trace-web.vercel.app/?demo=1",
    github: "https://github.com/SalmanLimbada/JobTrace",
    summary:
      "Full-stack job tracker + Chrome extension cutting tracking time by 80% — Next.js, TypeScript, Supabase.",
  },
];

export default function PortfolioContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <main className="relative z-10 max-w-2xl mx-auto px-6 py-16 sm:py-20">
      {/* Header */}
      <header className="pb-10 animate-fade-up" style={{ animationDelay: "0ms" }}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-semibold tracking-tight text-slate-50">
              Salman Limbada
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span>CS @</span>
                <Image
                  src="/logos/otu.png"
                  alt="Ontario Tech University logo"
                  width={18}
                  height={18}
                  className="rounded-[3px] object-contain"
                />
                <span>
                  Ontario Tech University{" "}
                  <span className="text-slate-500">&apos;28</span>
                </span>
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
              className="nav-link group/nav inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
            >
              <svg className="w-4 h-4 text-slate-200 transition-transform duration-150 group-hover/nav:-translate-y-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.96 10.96 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .31.2.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/salman-limbada/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="nav-link group/nav inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
            >
              <svg className="w-4 h-4 rounded-[3px] shrink-0 transition-transform duration-150 group-hover/nav:-translate-y-0.5" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="24" height="24" rx="4" fill="#0A66C2" />
                <path
                  fill="#ffffff"
                  d="M6.94 9.5H4.1V19h2.84V9.5ZM5.52 5a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3Zm4.6 4.5H12.8v1.3h.04c.38-.71 1.3-1.46 2.68-1.46 2.86 0 3.38 1.88 3.38 4.33V19h-2.83v-3.92c0-.93-.02-2.14-1.3-2.14-1.3 0-1.5 1.02-1.5 2.07V19H10.1V9.5Z"
                />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              aria-label="Resume"
              className="nav-link group/nav inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover/nav:-translate-y-0.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 3a2 2 0 0 1 2-2h6l5 5v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V3Z" fill="#e2e8f0" />
                <path d="M14 1v4a1 1 0 0 0 1 1h4l-5-5Z" fill="#94a3b8" />
                <rect x="9" y="10" width="7" height="1.6" rx="0.8" fill="#0f172a" />
                <rect x="9" y="13.5" width="7" height="1.6" rx="0.8" fill="#0f172a" />
                <rect x="9" y="17" width="4.5" height="1.6" rx="0.8" fill="#0f172a" />
              </svg>
              <span>Resume</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email ${EMAIL}`}
              className={`nav-link group/nav relative inline-flex items-center gap-1.5 transition-colors ${
                copied ? "text-sky-300" : "hover:text-sky-300"
              }`}
            >
              {copied ? (
                <svg className="w-4 h-4 text-sky-300 shrink-0 transition-transform duration-150 group-hover/nav:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-slate-200 shrink-0 transition-transform duration-150 group-hover/nav:-translate-y-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4 4h16a2 2 0 0 1 2 2v.4l-10 6.25L2 6.4V6a2 2 0 0 1 2-2zm-2 4.75V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.75l-9.47 5.92a1 1 0 0 1-1.06 0L2 8.75z" />
                </svg>
              )}
              <span>{copied ? "Copied!" : "Email"}</span>
              <span
                role="tooltip"
                className="pointer-events-none group-hover/nav:pointer-events-auto absolute left-1/2 -translate-x-1/2 top-full pt-2 z-20 opacity-0 -translate-y-1 group-hover/nav:opacity-100 group-hover/nav:translate-y-0 transition-all duration-150"
              >
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-700/80 bg-[#0f172a]/95 px-2.5 py-1 text-[11px] font-mono text-slate-200 shadow-lg hover:border-sky-400/50 transition-colors">
                  <span>{copied ? "Copied to clipboard" : EMAIL}</span>
                  {copied ? (
                    <svg className="w-3 h-3 text-sky-300 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg className="w-3 h-3 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="14" height="14" x="8" y="8" rx="2" />
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                    </svg>
                  )}
                </span>
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Experience */}
      <section
        className="py-9 border-t border-slate-800/80 animate-fade-up"
        style={{ animationDelay: "90ms" }}
      >
        <div className="font-mono text-[11px] uppercase tracking-widest text-sky-400 mb-6">
          Experience
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((item) => (
            <div key={item.company} className="flex items-start gap-4">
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
                  <div className="text-base font-medium text-slate-100">
                    {item.role}{" "}
                    <span className="text-slate-500 font-normal">@</span>{" "}
                    {item.company}
                  </div>
                  <span className="font-mono text-xs text-slate-500 shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        className="py-9 border-t border-slate-800/80 animate-fade-up"
        style={{ animationDelay: "180ms" }}
      >
        <div className="font-mono text-[11px] uppercase tracking-widest text-sky-400 mb-6">
          {PROJECTS.length === 1 ? "Project" : "Projects"}
        </div>

        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <div key={project.name} className="group/row flex items-start gap-4">
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} live demo`}
                className="w-9 h-9 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/row:scale-105"
              >
                <Image
                  src={project.logo}
                  alt={project.logoAlt}
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
              </a>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base font-medium text-slate-100 hover:text-sky-300 transition-colors"
                  >
                    {project.name}
                  </a>
                  <div className="flex items-center gap-3 font-mono text-xs text-slate-400 shrink-0">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-0.5 hover:text-sky-300 transition-colors"
                    >
                      <span>live demo</span>
                      <span className="inline-block transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                        ↗
                      </span>
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-0.5 hover:text-sky-300 transition-colors"
                    >
                      <span>github</span>
                      <span className="inline-block transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live GitHub Contributions */}
      <section
        className="pt-9 border-t border-slate-800/80 animate-fade-up"
        style={{ animationDelay: "270ms" }}
      >
        <div className="font-mono text-[11px] uppercase tracking-widest text-sky-400 mb-5">
          Contributions
        </div>
        {children}
      </section>
    </main>
  );
}
