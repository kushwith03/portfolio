"use client";

import React from "react";
import { FileDown, ArrowUpRight, Briefcase, GraduationCap, Code2, Copy, Github, Linkedin } from "lucide-react";
import skillsData from "../lib/data/skills.json";
import projectsData from "../lib/data/projects.json";
import { useToast } from "./ToastContext";

interface RecruiterBriefProps {
  onOpenResume: () => void;
  onExitBrief: () => void;
}

const RecruiterBrief: React.FC<RecruiterBriefProps> = ({
  onOpenResume,
  onExitBrief,
}) => {
  const { showToast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("kushwith03@gmail.com");
      showToast("Email copied: kushwith03@gmail.com");
    } catch {
      showToast("kushwith03@gmail.com");
    }
  };

  return (
    <section className="py-16 bg-[#F3F1EC] dark:bg-[#0E1013] border-b border-[#E5E0D5] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              30-Second Executive Brief
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-zinc-50 mt-1">
              Candidate Snapshot
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDFCF9] dark:bg-[#121417] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.08] hover:border-emerald-600/40 text-xs font-mono transition-colors"
            >
              <Copy className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Copy Email
            </button>
            <a
              href="https://www.linkedin.com/in/kushwith03/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDFCF9] dark:bg-[#121417] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.08] hover:border-emerald-600/40 text-xs font-mono transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> LinkedIn
            </a>
            <a
              href="https://github.com/kushwith03"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDFCF9] dark:bg-[#121417] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.08] hover:border-emerald-600/40 text-xs font-mono transition-colors"
            >
              <Github className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> GitHub
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-mono font-semibold"
            >
              <FileDown className="h-3.5 w-3.5" /> Open Resume PDF
            </button>
            <button
              type="button"
              onClick={onExitBrief}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FDFCF9] dark:bg-[#121417] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.08] text-xs font-mono"
            >
              Back to Full Portfolio
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1: Experience */}
          <div className="p-6 rounded-2xl bg-[#FDFCF9] dark:bg-[#121417] border border-[#E5E0D5] dark:border-white/[0.08] space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Briefcase className="h-4 w-4" /> Experience
            </div>
            {skillsData.experience.map((exp) => (
              <div key={exp.company} className="pt-3 border-t border-[#E5E0D5] dark:border-white/[0.06] first:border-t-0 first:pt-0">
                <p className="font-bold text-sm text-stone-900 dark:text-zinc-100">{exp.company}</p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-mono">{exp.period}</p>
                <p className="text-xs text-stone-600 dark:text-zinc-400 mt-1">{exp.role}</p>
                <p className="text-xs text-stone-500 dark:text-zinc-400 mt-2 leading-relaxed">
                  {exp.details[0]}
                </p>
              </div>
            ))}
          </div>

          {/* Column 2: Education & Benchmarks */}
          <div className="p-6 rounded-2xl bg-[#FDFCF9] dark:bg-[#121417] border border-[#E5E0D5] dark:border-white/[0.08] space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <GraduationCap className="h-4 w-4" /> Education &amp; Core Stack
            </div>
            <div>
              <p className="font-bold text-sm text-stone-900 dark:text-zinc-100">
                {skillsData.education.institution}
              </p>
              <p className="text-xs text-stone-600 dark:text-zinc-400 mt-0.5">
                {skillsData.education.degree}
              </p>
              <p className="text-xs font-mono text-emerald-700 dark:text-emerald-400 mt-1">
                CGPA {skillsData.education.cgpa} • {skillsData.education.timeline}
              </p>
            </div>
            <div className="pt-3 border-t border-[#E5E0D5] dark:border-white/[0.06]">
              <p className="text-xs font-mono text-stone-500 dark:text-zinc-400 mb-2">Primary Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {[...skillsData.technical.languages, ...skillsData.technical.backend.slice(0, 5)].map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 text-[11px] font-mono rounded bg-[#F9F8F5] dark:bg-[#181B20] border border-[#E5E0D5] dark:border-white/[0.06] text-stone-700 dark:text-zinc-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Top Projects */}
          <div className="p-6 rounded-2xl bg-[#FDFCF9] dark:bg-[#121417] border border-[#E5E0D5] dark:border-white/[0.08] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Code2 className="h-4 w-4" /> Key Projects
            </div>
            {projectsData.map((p) => (
              <a
                key={p.id}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-xl bg-[#F9F8F5] dark:bg-[#0B0C0E] border border-[#E5E0D5] dark:border-white/[0.06] hover:border-emerald-600/40 transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-stone-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                    {p.title}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-stone-400" />
                </div>
                <p className="text-[11px] text-stone-600 dark:text-zinc-400 mt-1 line-clamp-2">
                  {p.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecruiterBrief;
