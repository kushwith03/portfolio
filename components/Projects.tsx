"use client";

import React, { useState } from "react";
import { Project } from "../app/types";
import { Github, ArrowUpRight, Layers } from "lucide-react";
import { motion } from "framer-motion";
import projectsData from "../lib/data/projects.json";
import SpotlightCard from "./SpotlightCard";
import ArchitectureDrawer from "./ArchitectureDrawer";

const flagshipMetrics: Record<string, Array<{ label: string; value: string }>> = {
  "1": [
    { label: "Training Corpus", value: "~8K Frames" },
    { label: "Inference Latency", value: "<50 ms" },
    { label: "Control Mode", value: "Behavioral Cloning" },
  ],
};

const Projects: React.FC = () => {
  const [projects] = useState<Project[]>(projectsData as Project[]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="py-24 bg-[#F9F8F5] dark:bg-[#0B0C0E] transition-colors duration-300 border-b border-[#E5E0D5] dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-700 dark:text-emerald-400">
            04 / Featured Systems
          </span>
          <div className="h-px flex-1 bg-[#E5E0D5] dark:bg-white/[0.08]" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-zinc-50 tracking-[-0.02em]">
            Production &amp;{" "}
            <span className="font-serif italic font-normal text-stone-600 dark:text-zinc-400">
              AI Builds
            </span>
          </h2>
          <p className="text-sm text-stone-600 dark:text-zinc-400 max-w-md">
            Selected backend architectures, AI pipelines, and full-stack platforms with measurable latency and scale benchmarks.
          </p>
        </div>

        {/* Asymmetric 1+2 Flagship Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, idx) => {
            const isFlagship = idx === 0;
            const metrics = flagshipMetrics[project.id];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={isFlagship ? "lg:col-span-2" : ""}
              >
                <SpotlightCard className="h-full flex flex-col bg-[#FDFCF9] dark:bg-[#121417] rounded-2xl border border-[#E5E0D5] dark:border-white/[0.08] hover:border-emerald-600/50 dark:hover:border-emerald-500/40 transition-all hover:-translate-y-0.5 hover:shadow-md">
                  {/* Header Bar */}
                  <div className="px-6 pt-6 pb-4 border-b border-[#E5E0D5] dark:border-white/[0.06] flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-stone-500 dark:text-zinc-400 mb-2">
                        <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                          0{idx + 1}
                        </span>
                        <span>•</span>
                        <span>{project.timeline || "Project"}</span>
                        {isFlagship && (
                          <>
                            <span>•</span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold uppercase">
                              Flagship
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-zinc-100 tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#EFECE4] dark:bg-[#181B20] hover:bg-emerald-600 hover:text-white text-stone-700 dark:text-zinc-300 transition-colors border border-[#E5E0D5] dark:border-white/[0.06] flex-shrink-0"
                        aria-label={`View ${project.title} repository`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  {/* Card Content Body */}
                  <div className="flex-1 p-6 flex flex-col justify-between gap-6">
                    <div className={isFlagship ? "grid lg:grid-cols-12 gap-6 items-center" : ""}>
                      <p
                        className={`${
                          isFlagship ? "lg:col-span-7" : ""
                        } text-sm sm:text-base text-stone-600 dark:text-zinc-400 leading-relaxed`}
                      >
                        {project.description}
                      </p>

                      {isFlagship && metrics && (
                        <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 tabular-nums">
                          {metrics.map((m) => (
                            <div
                              key={m.label}
                              className="p-3 rounded-xl bg-[#F9F8F5] dark:bg-[#0B0C0E] border border-[#E5E0D5] dark:border-white/[0.06]"
                            >
                              <p className="text-sm sm:text-base font-bold font-mono text-stone-900 dark:text-zinc-100">
                                {m.value}
                              </p>
                              <p className="text-[10px] font-mono text-stone-500 dark:text-zinc-400 mt-0.5">
                                {m.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#E5E0D5] dark:border-white/[0.06]">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#F9F8F5] dark:bg-[#181B20] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.06]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-4 text-xs font-mono">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-stone-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" /> Source Repository
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EFECE4] dark:bg-[#181B20] text-stone-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-400 border border-[#E5E0D5] dark:border-white/[0.06] transition-colors"
                        >
                          <Layers className="h-3.5 w-3.5" /> Architecture
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ArchitectureDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
