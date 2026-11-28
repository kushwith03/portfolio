"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";
import skillsDataLocal from "../lib/data/skills.json";

const categoryConfig: Record<
  string,
  { title: string; icon: React.ElementType }
> = {
  languages: {
    title: "Programming Languages",
    icon: Code2,
  },
  backend: {
    title: "Backend & Distributed Systems",
    icon: Server,
  },
  problem_solving: {
    title: "DSA & Problem Solving",
    icon: Cpu,
  },
  db_cloud: {
    title: "Databases & Cloud / DevOps",
    icon: Database,
  },
  frontend_tools: {
    title: "Frontend & Developer Tools",
    icon: Layout,
  },
};

const Skills: React.FC = () => {
  const [skillsData] = useState<SkillsData>(skillsDataLocal);
  const { technical, achievements, experience } = skillsData;

  return (
    <section
      id="skills"
      className="py-24 bg-[#EDE7DA] dark:bg-[#0E1013] transition-colors duration-300 border-b border-[#DED6C6] dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Experience Section */}
        {experience && experience.length > 0 && (
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
                02 / Experience
              </span>
              <div className="h-px flex-1 bg-zinc-200 dark:bg-white/[0.08]" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-[-0.02em] mb-12">
              Professional Journey
            </h2>

            <div className="relative pl-6 sm:pl-8 border-l border-zinc-200 dark:border-white/[0.1] space-y-10">
              {experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="relative bg-[#FAF7F0] dark:bg-[#121417] rounded-2xl border border-[#DED6C6] dark:border-white/[0.08] p-6 sm:p-8"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[31px] sm:-left-[39px] top-8 w-3 h-3 rounded-full border-2 border-white dark:border-[#0E1013] ${
                      idx === 0 ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-600"
                    }`}
                  />

                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-zinc-200/80 dark:border-white/[0.06]">
                    <div>
                      <span
                        className={`inline-block px-2.5 py-0.5 text-[11px] font-mono font-semibold rounded-md border ${
                          idx === 0
                            ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20"
                            : "bg-zinc-100 dark:bg-[#181B20] text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/[0.08]"
                        }`}
                      >
                        {exp.badge || "Experience"}
                      </span>
                      <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-2.5">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap md:flex-col items-start md:items-end gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-zinc-400" /> {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-zinc-400" /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {exp.details.map((detail, dIdx) => (
                      <li
                        key={dIdx}
                        className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 flex items-start gap-3"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-1" />
                        <span className="leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Technical Arsenal Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
            03 / Technical Stack
          </span>
          <div className="h-px flex-1 bg-zinc-200 dark:bg-white/[0.08]" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-[-0.02em]">
            Tools &amp; Architecture
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
            Production technologies across enterprise Java microservices, full-stack TypeScript, and cloud infrastructure.
          </p>
        </div>

        {/* Technical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(technical).map(([category, skills]) => {
            const config = categoryConfig[category] || {
              title: category,
              icon: Code2,
            };
            const Icon = config.icon;

            return (
              <div
                key={category}
                className="bg-[#FAF7F0] dark:bg-[#121417] p-6 rounded-2xl border border-[#DED6C6] dark:border-white/[0.08] hover:border-emerald-600/40 dark:hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-white dark:bg-[#181B20] text-emerald-600 dark:text-emerald-400 border border-zinc-200 dark:border-white/[0.06]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                    {config.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(skills as string[]).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-white dark:bg-[#181B20] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06] rounded-md text-xs font-mono"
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
        <div className="mt-20 pt-12 border-t border-zinc-200 dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5 mb-8">
            <Award className="h-5 w-5 text-amber-500" />
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
              Certifications &amp; Milestones
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#FAF7F0] dark:bg-[#121417] rounded-2xl border border-[#DED6C6] dark:border-white/[0.08] relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-amber-500" />
                <p className="font-bold text-base text-zinc-900 dark:text-zinc-100 mt-1">
                  {item.title}
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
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
