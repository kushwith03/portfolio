"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SkillsData } from "../app/types";
import {
  Code2,
  Layout,
  Server,
  Database,
  Award,
  Calendar,
  MapPin,
  CheckCircle2,
  Cpu,
  ArrowRight,
} from "lucide-react";
import skillsDataLocal from "../lib/data/skills.json";

const categoryConfig: Record<
  string,
  { title: string; icon: React.ElementType; span?: string }
> = {
  backend: {
    title: "Backend & Distributed Systems",
    icon: Server,
    span: "lg:col-span-2",
  },
  languages: {
    title: "Programming Languages",
    icon: Code2,
  },
  db_cloud: {
    title: "Databases & Cloud / DevOps",
    icon: Database,
  },
  problem_solving: {
    title: "DSA & Problem Solving",
    icon: Cpu,
  },
  frontend_tools: {
    title: "Frontend & Developer Tools",
    icon: Layout,
  },
};

const Skills: React.FC = () => {
  const [skillsData] = useState<SkillsData>(skillsDataLocal);
  const { technical, achievements, experience } = skillsData;
  const [selectedExp, setSelectedExp] = useState(0);

  const activeExp = experience[selectedExp] || experience[0];

  return (
    <section
      id="skills"
      className="py-24 bg-[#F3F1EC] dark:bg-[#0E1013] transition-colors duration-300 border-b border-[#E5E0D5] dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Experience Section: Interactive Split-Pane Ledger */}
        {experience && experience.length > 0 && (
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-700 dark:text-emerald-400">
                02 / Experience
              </span>
              <div className="h-px flex-1 bg-[#DDD8CC] dark:bg-white/[0.08]" />
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-zinc-50 tracking-[-0.02em]">
                Professional{" "}
                <span className="font-serif italic font-normal text-stone-600 dark:text-zinc-400">
                  Journey
                </span>
              </h2>
              <p className="text-xs font-mono text-stone-500 dark:text-zinc-400">
                Select a role to inspect deliverables
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Company Selector with Career Flow Rail */}
              <div className="lg:col-span-4 relative pl-6 space-y-4">
                {/* Vertical Progression Rail */}
                <div className="absolute left-[9px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-emerald-500/70 via-[#DDD8CC] to-transparent dark:via-white/[0.12]" />

                {experience.map((exp, idx) => {
                  const isActive = idx === selectedExp;
                  return (
                    <div key={exp.company} className="relative">
                      {/* Timeline Node */}
                      <span
                        className={`absolute -left-[22px] top-6 w-3.5 h-3.5 rounded-full border-2 border-[#F3F1EC] dark:border-[#0E1013] transition-colors ${
                          isActive
                            ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                            : "bg-stone-400 dark:bg-zinc-600"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => setSelectedExp(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all relative overflow-hidden group ${
                          isActive
                            ? "bg-[#FDFCF9] dark:bg-[#121417] border-emerald-600/50 dark:border-emerald-500/40 shadow-sm"
                            : "bg-[#F9F8F5]/70 dark:bg-[#121417]/50 border-[#E5E0D5] dark:border-white/[0.06] hover:bg-[#FDFCF9] dark:hover:bg-[#121417]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono text-stone-500 dark:text-zinc-400">
                            0{idx + 1} • {exp.period}
                          </span>
                          {exp.badge && (
                            <span
                              className={`px-2 py-0.5 text-[10px] font-mono font-semibold rounded border ${
                                idx === 0
                                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20"
                                  : "bg-[#EFECE4] dark:bg-[#181B20] text-stone-600 dark:text-zinc-400 border-[#E5E0D5] dark:border-white/[0.08]"
                              }`}
                            >
                              {exp.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-1.5">
                          <p className="font-bold text-base text-stone-900 dark:text-zinc-100">
                            {exp.company}
                          </p>
                          <ArrowRight
                            className={`h-4 w-4 flex-shrink-0 transition-transform ${
                              isActive
                                ? "text-emerald-600 dark:text-emerald-400 translate-x-0.5"
                                : "text-stone-400 dark:text-zinc-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
                            }`}
                          />
                        </div>

                        <p className="text-xs text-stone-600 dark:text-zinc-400 mt-0.5 line-clamp-1">
                          {exp.role}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Right Active Role Details */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  {activeExp && (
                    <motion.div
                      key={activeExp.company}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="bg-[#FDFCF9] dark:bg-[#121417] rounded-2xl border border-[#E5E0D5] dark:border-white/[0.08] p-6 sm:p-8 shadow-sm"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E5E0D5] dark:border-white/[0.06]">
                        <div>
                          <h3 className="text-xl font-bold text-stone-900 dark:text-zinc-100">
                            {activeExp.role}
                          </h3>
                          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                            {activeExp.company}
                          </p>
                        </div>

                        <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 text-xs text-stone-500 dark:text-zinc-400 font-mono">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" /> {activeExp.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" /> {activeExp.location}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-5 space-y-3.5">
                        {activeExp.details.map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="text-sm sm:text-base text-stone-700 dark:text-zinc-300 flex items-start gap-3"
                          >
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-1" />
                            <span className="leading-relaxed">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}

        {/* Technical Arsenal Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-700 dark:text-emerald-400">
            03 / Technical Stack
          </span>
          <div className="h-px flex-1 bg-[#DDD8CC] dark:bg-white/[0.08]" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-zinc-50 tracking-[-0.02em]">
            Tools &amp;{" "}
            <span className="font-serif italic font-normal text-stone-600 dark:text-zinc-400">
              Architecture
            </span>
          </h2>
          <p className="text-sm text-stone-600 dark:text-zinc-400 max-w-md">
            Production technologies across enterprise Java microservices, full-stack TypeScript, and cloud infrastructure.
          </p>
        </div>

        {/* Asymmetric Technical Bento Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {["backend", "languages", "db_cloud", "problem_solving", "frontend_tools"]
            .filter((key) => key in technical)
            .map((category) => {
              const skills = technical[category as keyof typeof technical];
              const config = categoryConfig[category] || {
                title: category,
                icon: Code2,
              };
              const Icon = config.icon;

              return (
                <div
                  key={category}
                  className={`${config.span || ""} bg-[#FDFCF9] dark:bg-[#121417] p-6 rounded-2xl border border-[#E5E0D5] dark:border-white/[0.08] hover:border-emerald-600/40 dark:hover:border-emerald-500/40 transition-colors`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-[#EFECE4] dark:bg-[#181B20] text-emerald-700 dark:text-emerald-400 border border-[#E5E0D5] dark:border-white/[0.06]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-bold text-base text-stone-900 dark:text-zinc-100">
                      {config.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-[#F9F8F5] dark:bg-[#181B20] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.06] rounded-md text-xs font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>

        {/* Certifications & Milestones */}
        <div className="mt-20 pt-12 border-t border-[#DDD8CC] dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5 mb-8">
            <Award className="h-5 w-5 text-amber-600 dark:text-amber-500" />
            <h3 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-zinc-100 tracking-tight">
              Certifications &amp; Milestones
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#FDFCF9] dark:bg-[#121417] rounded-2xl border border-[#E5E0D5] dark:border-white/[0.08] relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-600 to-amber-500" />
                <p className="font-bold text-base text-stone-900 dark:text-zinc-100 mt-1">
                  {item.title}
                </p>
                <p className="text-sm text-stone-600 dark:text-zinc-400 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
