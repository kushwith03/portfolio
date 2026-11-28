"use client";

import React, { useState } from "react";
import { Project } from "../app/types";
import { Github, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import projectsData from "../lib/data/projects.json";

const Projects: React.FC = () => {
  const [projects] = useState<Project[]>(projectsData as Project[]);

  return (
    <section
      id="projects"
      className="py-24 bg-[#F5F1E8] dark:bg-[#0B0C0E] transition-colors duration-300 border-b border-[#DED6C6] dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
            04 / Featured Systems
          </span>
          <div className="h-px flex-1 bg-zinc-200 dark:bg-white/[0.08]" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-[-0.02em]">
            Production &amp; AI Builds
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
            Selected backend architectures, AI pipelines, and full-stack platforms with measurable latency and scale benchmarks.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col bg-[#FAF7F0] dark:bg-[#121417] rounded-2xl border border-[#DED6C6] dark:border-white/[0.08] hover:border-emerald-600/50 dark:hover:border-emerald-500/40 transition-all hover:-translate-y-0.5 hover:shadow-md overflow-hidden"
            >
              {/* Crisp Header Bar */}
              <div className="px-6 pt-6 pb-4 border-b border-zinc-100 dark:border-white/[0.06] flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2">
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      0{idx + 1}
                    </span>
                    <span>•</span>
                    <span>{project.timeline || "Project"}</span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-zinc-100 dark:bg-[#181B20] hover:bg-emerald-500 hover:text-white text-zinc-600 dark:text-zinc-300 transition-colors border border-zinc-200 dark:border-white/[0.06] flex-shrink-0"
                    aria-label={`View ${project.title} repository`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              {/* Card Content Body */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-100 dark:border-white/[0.06]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-zinc-50 dark:bg-[#181B20] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.link && (
                    <div className="mt-5 pt-2 flex items-center text-xs font-mono">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" /> Source Repository
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
