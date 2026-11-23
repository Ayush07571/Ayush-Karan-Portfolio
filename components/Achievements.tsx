"use client";

import Reveal from "./Reveal";
import { Trophy, Award, Star, Flame } from "lucide-react";

interface Achievement {
  title: string;
  issuer: string;
  badge: string;
  color: string;
  icon: any;
  desc: string;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Winner — AI-ZEN Hackathon",
    issuer: "Google Crowdsource",
    badge: "1st Place Winner",
    color: "text-accent-amber border-accent-amber/40 bg-accent-amber/15",
    icon: Trophy,
    desc: "First place team award for constructing AI applications leveraging Google Crowdsource API.",
  },
  {
    title: "HackerRank 3★ Python Badge",
    issuer: "HackerRank",
    badge: "3★ Specialist Rating",
    color: "text-accent-emerald border-accent-emerald/40 bg-accent-emerald/15",
    icon: Award,
    desc: "Earned 3-star Python specialist badge demonstrating problem-solving capabilities, algorithm logic, and data handling.",
  },
  {
    title: "Founder — EvolVIT Club",
    issuer: "VIT Bhopal University",
    badge: "100th Official Club",
    color: "text-accent-cyan border-accent-cyan/40 bg-accent-cyan/15",
    icon: Star,
    desc: "Established the university's 100th official club, creating live tech projects for student developers.",
  },
  {
    title: "Hacktoberfest Contributor",
    issuer: "Open Source",
    badge: "All 4 Levels Merged",
    color: "text-accent-coral border-accent-coral/40 bg-accent-coral/15",
    icon: Flame,
    desc: "Successfully merged qualifying open-source pull requests across all 4 contribution tiers.",
  },
];

const TICKER_ITEMS = [
  "Winner — AI-ZEN Hackathon (Google Crowdsource)",
  "The Bits and Bytes of Computer Networking — Google Coursera",
  "Founder — EvolVIT, VIT Bhopal's 100th Official Club",
  "Hacktoberfest 2024 Contributor — All 4 Levels Merged",
  "HackerRank — 3★ Python Specialist Badge",
];

export default function Achievements() {
  const marqueeList = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section id="achievements" className="relative py-14 sm:py-20 border-y border-line bg-panel-solid/50 z-10 overflow-hidden">
      {/* Marquee Banner */}
      <div className="no-scrollbar overflow-hidden py-3 sm:py-4 border-b border-line bg-ink/60">
        <div className="animate-marquee flex w-max gap-8 sm:gap-12 whitespace-nowrap">
          {marqueeList.map((item, i) => (
            <span key={i} className="flex items-center gap-2.5 sm:gap-3 font-sans text-xs sm:text-sm text-muted">
              <span className="text-accent-purple animate-pulse">◆</span>
              <span className="text-ivory font-semibold">{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-16">
        <Reveal>
          <div className="flex items-center gap-2">
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-accent-cyan">
              06 &bull; Honors &amp; Achievements
            </span>
            <div className="h-[1px] flex-1 bg-line" />
          </div>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-ivory tracking-tight">
            Recognitions &amp; Achievements
          </h2>
        </Reveal>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.1} className="flex">
                <div className="glass-panel-interactive w-full rounded-2xl p-5 sm:p-6 border border-line flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-xl border ${item.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-sans text-[10px] font-semibold text-muted border border-line px-2 py-0.5 rounded">
                        {item.issuer}
                      </span>
                    </div>

                    <h3 className="mt-4 font-sans text-sm sm:text-base font-bold text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-6 pt-4 border-t border-line">
                    <span className={`inline-block font-sans text-[10px] font-semibold rounded-full border px-2.5 py-0.5 ${item.color}`}>
                      {item.badge}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
