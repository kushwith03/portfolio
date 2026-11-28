"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, Github, Layers } from "lucide-react";
import { Project } from "../app/types";

interface ArchitectureSpec {
  pipeline: Array<{ stage: string; detail: string }>;
  decisions: string[];
}

const specs: Record<string, ArchitectureSpec> = {
  "1": {
    pipeline: [
      { stage: "CARLA / Cityscapes", detail: "~8K multimodal 128×128 RGB frames" },
      { stage: "PyTorch AutoEncoder", detail: "Compresses road semantics to 8,192-D latent vector" },
      { stage: "ControlNet MLP", detail: "Maps latent vector to steering, throttle & brake" },
      { stage: "Closed-Loop Driver", detail: "<50 ms inference latency under weather shifts" },
    ],
    decisions: [
      "Decoupled perception from control so visual features can be inspected independently of steering logic.",
      "Applied synthetic weather and lighting augmentation to prevent overfitting to clear-day frames.",
    ],
  },
  "2": {
    pipeline: [
      { stage: "React Hook Form", detail: "Debounced state sync for <100 ms live preview" },
      { stage: "Express + JWT API", detail: "Authenticated persistence in MongoDB" },
      { stage: "Gemini AI Engine", detail: "JD keyword gap analysis & bullet synthesis" },
      { stage: "@react-pdf/renderer", detail: "Client-side vector PDF generation" },
    ],
    decisions: [
      "Generated PDFs client-side with @react-pdf/renderer to keep server CPU/memory overhead near zero.",
      "Debounced form-to-preview updates so typing remains smooth even on complex multi-section resumes.",
    ],
  },
  "3": {
    pipeline: [
      { stage: "Bootstrap 5 Client", detail: "Decoupled static UI consuming REST APIs" },
      { stage: "Express MVC Router", detail: "JWT auth middleware & bcrypt verification" },
      { stage: "Query Layer", detail: "Parameterized SQL + B-tree indexes & cursor pagination" },
      { stage: "Neon PostgreSQL", detail: "Connection-pooled storage sustaining <30 ms reads" },
    ],
    decisions: [
      "Used cursor-based pagination and B-tree indexes instead of OFFSET to keep feed queries under 30 ms.",
      "Enforced parameterized queries across all models to eliminate SQL injection surface.",
    ],
  },
};

interface ArchitectureDrawerProps {
  project: Project | null;
  onClose: () => void;
}

const ArchitectureDrawer: React.FC<ArchitectureDrawerProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  const spec = project ? specs[project.id] : null;

  return (
    <AnimatePresence>
      {project && spec && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} architecture`}
          className="fixed inset-0 z-[115] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/40 dark:bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-[#FDFCF9] dark:bg-[#121417] border-l border-[#E5E0D5] dark:border-white/[0.1] h-full overflow-y-auto p-6 sm:p-8 z-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5E0D5] dark:border-white/[0.08]">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <Layers className="h-3.5 w-3.5" /> System Architecture
                  </span>
                  <h3 className="text-xl font-bold text-stone-900 dark:text-zinc-100 mt-1">
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close architecture drawer"
                  className="p-2 rounded-lg text-stone-500 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-[#EFECE4] dark:hover:bg-[#181B20]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Data Flow Pipeline */}
              <div className="mt-6">
                <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-zinc-400 mb-3">
                  Data &amp; Control Flow
                </p>
                <div className="space-y-2.5">
                  {spec.pipeline.map((step, idx) => (
                    <div key={step.stage}>
                      <div className="p-3.5 rounded-xl bg-[#F9F8F5] dark:bg-[#0B0C0E] border border-[#E5E0D5] dark:border-white/[0.06]">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-stone-900 dark:text-zinc-100">
                            0{idx + 1} • {step.stage}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 dark:text-zinc-400 mt-1">
                          {step.detail}
                        </p>
                      </div>
                      {idx < spec.pipeline.length - 1 && (
                        <div className="flex justify-center py-1">
                          <ArrowRight className="h-3.5 w-3.5 rotate-90 text-emerald-600 dark:text-emerald-400" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Decisions */}
              <div className="mt-7">
                <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-zinc-400 mb-3">
                  Key Engineering Trade-offs
                </p>
                <ul className="space-y-2.5">
                  {spec.decisions.map((d) => (
                    <li
                      key={d}
                      className="text-sm text-stone-700 dark:text-zinc-300 leading-relaxed pl-3 border-l-2 border-emerald-500/60"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {project.link && (
              <div className="mt-8 pt-5 border-t border-[#E5E0D5] dark:border-white/[0.08]">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-mono font-semibold hover:bg-stone-800 dark:hover:bg-white transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>Inspect Source on GitHub</span>
                </a>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ArchitectureDrawer;
