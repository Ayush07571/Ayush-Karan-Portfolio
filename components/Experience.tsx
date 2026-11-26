"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { Calendar, CheckCircle, ExternalLink, Briefcase, Users } from "lucide-react";

interface SubRole {
  title: string;
  period: string;
  bullets: string[];
}

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  url?: string;
  displayUrl?: string;
  period: string;
  badge: string;
  badgeColor: string;
  accentColor: string;
  bullets?: string[];
  subRoles?: SubRole[];
  tags: string[];
}

const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: "ripplica",
    role: "Web Development & SEO Intern",
    organization: "Ripplica",
    period: "Sep '26 — Present",
    badge: "Active Role",
    badgeColor: "bg-accent-purple/20 text-accent-purple border-accent-purple/40",
    accentColor: "border-accent-purple text-accent-purple",
    bullets: [
      "Develop and improve live client websites, working on frontend development and CMS integration.",
      "Handle SEO and website optimization, building with static site generation (SSG) alongside prior SSR experience.",
    ],
    tags: ["Next.js", "SSG & SSR", "CMS Integration", "Technical SEO", "Website Optimization", "React"],
  },
  {
    id: "datatrack",
    role: "Software Development Intern",
    organization: "Datatrack",
    url: "https://pracup.co.in",
    displayUrl: "pracup.co.in",
    period: "Mar '26 — Jun '26",
    badge: "Completed",
    badgeColor: "bg-accent-emerald/20 text-accent-emerald border-accent-emerald/40",
    accentColor: "border-accent-emerald text-accent-emerald",
    bullets: [
      "Building an AI-powered worksheet generation platform (pracup.co.in) that automates personalized worksheet creation, currently in active testing and refinement ahead of public launch.",
      "Developed responsive landing pages and interactive 3D web experiences using Next.js and Speckit for client-facing product pages.",
    ],
    tags: ["Next.js", "Speckit", "AI Integration", "3D Web", "pracup.co.in", "MongoDB"],
  },
  {
    id: "quantumard",
    role: "Software Development Intern",
    organization: "Quantumard",
    period: "Dec '25 — Feb '26",
    badge: "Completed",
    badgeColor: "bg-accent-cyan/20 text-accent-cyan border-accent-cyan/40",
    accentColor: "border-accent-cyan text-accent-cyan",
    bullets: [
      "Built a Role-Based Project Management System with secure role-based access control, task tracking, and multi-user collaboration using Next.js and MongoDB.",
      "Participated in requirement analysis, testing, and deployment of scalable web applications across the team's project pipeline.",
    ],
    tags: ["Next.js", "Node.js", "MongoDB", "RBAC Security", "REST APIs", "Git"],
  },
];

const LEADERSHIP_EXPERIENCES: ExperienceItem[] = [
  {
    id: "evolvit",
    role: "Tech Team Co-Lead & Founder",
    organization: "EvolVIT Club, VIT Bhopal University",
    period: "Oct '25 — Present",
    badge: "100th Official Club",
    badgeColor: "bg-accent-purple/20 text-accent-purple border-accent-purple/40",
    accentColor: "border-accent-purple text-accent-purple",
    subRoles: [
      {
        title: "Tech Team Co-Lead",
        period: "Sep '26 — Present",
        bullets: [
          "Lead the club's tech team, mentoring members and building web and automation projects; handed coordination to new members.",
        ],
      },
      {
        title: "Founder & Student Coordinator",
        period: "Oct '25 — Aug '26",
        bullets: [
          "Founded VIT Bhopal's 100th official club, connecting students with industry through internships and live projects.",
          "Launched the EvolVIT Internship Program and led the Idea2Industry initiative, linking students with startups, ideathons, and industrial visits.",
        ],
      },
    ],
    tags: ["Club Founder", "Tech Team Lead", "Idea2Industry", "Internship Program", "Student Mentorship", "Web & Automation"],
  },
  {
    id: "fintech",
    role: "Tech Team Co-Lead",
    organization: "FinTech Club, VIT Bhopal University",
    period: "Nov '25 — Oct '26",
    badge: "Nov '25 — Oct '26",
    badgeColor: "bg-accent-cyan/20 text-accent-cyan border-accent-cyan/40",
    accentColor: "border-accent-cyan text-accent-cyan",
    bullets: [
      "Promoted from Core Member (Nov '24 – Nov '25) to Tech Team Co-Lead based on technical contributions and project leadership.",
      "Mentored club members and led development of FinTech web projects, ensuring code quality and timely delivery.",
    ],
    tags: ["FinTech", "Tech Team Co-Lead", "Web Development", "Code Quality", "Peer Mentorship", "Project Leadership"],
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<"work" | "leadership">("work");

  const currentItems = activeTab === "work" ? WORK_EXPERIENCES : LEADERSHIP_EXPERIENCES;

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28 z-10">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans text-xs font-semibold uppercase tracking-widest text-accent-cyan">
                02 &bull; Experience &amp; Leadership
              </span>
              <div className="h-[1px] w-12 bg-line" />
            </div>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-ivory tracking-tight">
              Where I&apos;ve Engineered &amp; Led
            </h2>
          </div>

          {/* High-Visibility Segmented Switcher */}
          <div className="flex items-center p-1.5 rounded-2xl border border-line-bright bg-panel-solid shadow-glow-purple/20 backdrop-blur-xl">
            <button
              onClick={() => setActiveTab("work")}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-all ${
                activeTab === "work"
                  ? "bg-gradient-to-r from-accent-purple to-indigo-600 text-white shadow-glow"
                  : "text-muted hover:text-ivory hover:bg-panel-light"
              }`}
            >
              <Briefcase className="h-4 w-4" />
              <span>Work Experience</span>
              <span
                className={`ml-1 text-[11px] rounded-full px-2 py-0.5 font-mono ${
                  activeTab === "work"
                    ? "bg-white/20 text-white"
                    : "bg-ink/60 text-muted"
                }`}
              >
                3
              </span>
            </button>

            <button
              onClick={() => setActiveTab("leadership")}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-all ${
                activeTab === "leadership"
                  ? "bg-gradient-to-r from-accent-cyan to-blue-600 text-white shadow-glow-cyan"
                  : "text-muted hover:text-ivory hover:bg-panel-light"
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Leadership &amp; Clubs</span>
              <span
                className={`ml-1 text-[11px] rounded-full px-2 py-0.5 font-mono ${
                  activeTab === "leadership"
                    ? "bg-white/20 text-white"
                    : "bg-ink/60 text-muted"
                }`}
              >
                2
              </span>
            </button>
          </div>
        </div>

        {/* Tab Context Banner */}
        <div className="mt-4 flex items-center gap-2 font-mono text-xs text-muted">
          <span className="text-accent-cyan font-bold">&gt;</span>
          <span>Showing:</span>
          <span className="text-ivory font-semibold">
            {activeTab === "work"
              ? "Professional Engineering & SEO Internships (3 roles)"
              : "University Leadership, Club Founding & Technical Co-Lead Roles (2 organizations)"}
          </span>
        </div>
      </Reveal>

      {/* Timeline List */}
      <div className="mt-8 sm:mt-12 relative border-l-2 border-line/60 ml-3 sm:ml-8 space-y-8 sm:space-y-12 pl-5 sm:pl-10">
        {currentItems.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.1} className="relative group">
            {/* Timeline Node Point */}
            <div
              className={`absolute -left-[1.7rem] sm:-left-[3.05rem] top-1.5 h-5 w-5 rounded-full border-2 bg-ink shadow-glow transition-transform group-hover:scale-125 ${item.accentColor}`}
            >
              <div className="h-full w-full rounded-full bg-current opacity-40 animate-pulse" />
            </div>

            {/* Main Card */}
            <div className="glass-panel-interactive rounded-2xl p-5 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-xs font-medium text-muted flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-accent-purple shrink-0" />
                      {item.period}
                    </span>
                    <span className={`font-sans text-[10px] rounded-full border px-2.5 py-0.5 font-semibold ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg sm:text-2xl font-bold text-ivory flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span>{item.role}</span>
                    <span className="text-muted font-normal text-sm sm:text-lg">
                      @ {item.organization}
                    </span>
                  </h3>
                </div>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-lg border border-line bg-panel-light px-3 py-1.5 font-sans text-xs font-semibold text-accent-cyan hover:border-accent-cyan hover:bg-accent-cyan/10 transition-all w-fit"
                  >
                    <span>{item.displayUrl || item.organization}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* Standard Bullets (Single Role) */}
              {item.bullets && (
                <ul className="mt-5 sm:mt-6 space-y-3">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-muted leading-relaxed">
                      <CheckCircle className="h-4 w-4 text-accent-purple shrink-0 mt-0.5" />
                      <span className="text-ivory/90">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Sub-Roles (Multi-Role e.g. EvolVIT Club Founder + Tech Co-Lead) */}
              {item.subRoles && (
                <div className="mt-5 sm:mt-6 space-y-5">
                  {item.subRoles.map((sub, sIdx) => (
                    <div key={sIdx} className="rounded-xl border border-line/60 bg-panel-light/40 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-line/40 pb-2">
                        <h4 className="font-sans text-sm font-bold text-ivory">
                          {sub.title}
                        </h4>
                        <span className="font-sans text-xs text-accent-cyan font-medium">
                          {sub.period}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {sub.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-muted leading-relaxed">
                            <CheckCircle className="h-4 w-4 text-accent-purple shrink-0 mt-0.5" />
                            <span className="text-ivory/90">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech / Skill Tags */}
              <div className="mt-5 sm:mt-6 flex flex-wrap gap-2 pt-4 border-t border-line">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-line bg-ink/70 px-2.5 py-1 font-sans text-[11px] font-medium text-muted hover:text-ivory hover:border-accent-purple/40 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
