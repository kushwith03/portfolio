"use client";

import React, { useState, useEffect } from "react";
import { TypeAnimation } from "react-type-animation";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  FileDown,
  Code2,
  Building2,
  Zap,
  Terminal,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import SpotlightCard from "./SpotlightCard";

interface HeroProps {
  onOpenResume?: () => void;
  briefMode?: boolean;
  onToggleBriefMode?: () => void;
}

const impactMetrics = [
  { label: "iBanking APIs", value: "8+", detail: "Java & Spring Boot microservices" },
  { label: "CVEs Remediated", value: "20+", detail: "Core iBank India security" },
  { label: "CI/CD Failures", value: "-30%", detail: "Azure DevOps automation" },
  { label: "CARLA Inference", value: "<50ms", detail: "PyTorch behavioral cloning" },
];

const Hero: React.FC<HeroProps> = ({
  onOpenResume,
  briefMode = false,
  onToggleBriefMode,
}) => {
  const [activeTab, setActiveTab] = useState<"profile" | "code" | "impact">("profile");
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center bg-[#F9F8F5] dark:bg-[#0B0C0E] overflow-hidden transition-colors duration-300 pt-24 pb-16 border-b border-[#E5E0D5] dark:border-white/[0.06]"
    >
      <div className="absolute inset-0 bg-grain pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Headline, Bio & Primary CTAs */}
          <motion.div
            className="w-full lg:col-span-7 relative z-20 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Line */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#FDFCF9] dark:bg-[#121417] border border-[#E5E0D5] dark:border-white/[0.08] text-stone-700 dark:text-zinc-300 text-xs font-mono shadow-sm">
                <Building2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                <span>Standard Chartered • Digital Banking</span>
                <span className="text-stone-300 dark:text-zinc-700">/</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                  BLR{istTime ? ` • ${istTime}` : ", IN"}
                </span>
              </div>

              {onToggleBriefMode && (
                <button
                  type="button"
                  onClick={onToggleBriefMode}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-0 rounded-md border text-xs font-mono transition-colors ${
                    briefMode
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-[#FDFCF9] dark:bg-[#121417] text-stone-600 dark:text-zinc-400 border-[#E5E0D5] dark:border-white/[0.08] hover:border-emerald-600/40"
                  }`}
                >
                  <Zap className="h-3 w-3" />
                  <span>{briefMode ? "Exit 30s Brief" : "30s Recruiter Brief"}</span>
                </button>
              )}
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-6 text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-extrabold tracking-[-0.03em] text-stone-900 dark:text-zinc-50 leading-[1.06]"
            >
              <span>R Khushwith </span>
              <span className="relative inline-block font-serif italic font-normal text-[1.08em] text-stone-900 dark:text-zinc-50">
                Kumar
                <span className="absolute -bottom-0.5 left-0 right-0 h-[3px] bg-emerald-600/80 dark:bg-emerald-500/80 rounded-full" />
              </span>
              <div className="mt-3 text-xl sm:text-2xl md:text-3xl xl:text-4xl font-semibold font-mono min-h-[1.3em] flex items-center tracking-tight">
                <span className="text-emerald-700 dark:text-emerald-400 inline-block">
                  <TypeAnimation
                    sequence={[
                      "Java & Spring Boot",
                      1500,
                      "iBank Microservices",
                      1500,
                      "Node.js & PostgreSQL",
                      1500,
                      "277+ DSA in Java",
                      1500,
                      "AI & CARLA Builder",
                      1500,
                    ]}
                    speed={50}
                    repeat={Infinity}
                  />
                </span>
              </div>
            </motion.h1>

            {/* Bio Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-stone-600 dark:text-zinc-400 max-w-xl leading-relaxed"
            >
              Software Engineer at <strong className="text-stone-900 dark:text-zinc-200 font-semibold">Standard Chartered</strong> &amp; CSE (Data Science) graduate from <strong className="text-stone-900 dark:text-zinc-200 font-semibold">RNSIT (8.57 CGPA)</strong>. Building enterprise microservices with <strong className="text-stone-900 dark:text-zinc-200 font-semibold">Java, Spring Boot &amp; PostgreSQL</strong>, CI/CD pipelines, and full-stack systems.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row gap-3 justify-start items-center"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white dark:text-zinc-950 bg-stone-900 dark:bg-zinc-100 hover:bg-stone-800 dark:hover:bg-white rounded-xl transition-colors group shadow-sm"
              >
                <span>View Featured Systems</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.button
                type="button"
                onClick={onOpenResume}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-stone-800 dark:text-zinc-200 bg-[#FDFCF9] dark:bg-[#121417] hover:bg-[#EFECE4] dark:hover:bg-[#181B20] border border-[#E5E0D5] dark:border-white/[0.1] rounded-xl transition-colors group cursor-pointer"
              >
                <FileDown className="mr-2 h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                <span>Resume / CV</span>
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center justify-start gap-2.5 pt-6 border-t border-[#E5E0D5] dark:border-white/[0.08]"
            >
              <a
                href="https://github.com/kushwith03"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 min-h-[44px] sm:min-h-0 rounded-lg bg-[#FDFCF9] dark:bg-[#121417] hover:border-emerald-600/50 dark:hover:border-white/[0.2] text-stone-700 dark:text-zinc-300 transition-colors border border-[#E5E0D5] dark:border-white/[0.08] text-xs font-mono"
              >
                <Github className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                <span>github/kushwith03</span>
              </a>

              <a
                href="https://www.linkedin.com/in/kushwith03/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 min-h-[44px] sm:min-h-0 rounded-lg bg-[#FDFCF9] dark:bg-[#121417] hover:border-emerald-600/50 dark:hover:border-white/[0.2] text-stone-700 dark:text-zinc-300 transition-colors border border-[#E5E0D5] dark:border-white/[0.08] text-xs font-mono"
              >
                <Linkedin className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                <span>linkedin/kushwith03</span>
              </a>

              <a
                href="https://leetcode.com/u/kushwith_03/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 min-h-[44px] sm:min-h-0 rounded-lg bg-[#FDFCF9] dark:bg-[#121417] hover:border-amber-600/50 dark:hover:border-white/[0.2] text-stone-700 dark:text-zinc-300 transition-colors border border-[#E5E0D5] dark:border-white/[0.08] text-xs font-mono"
              >
                <Code2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                <span>leetcode/kushwith_03</span>
              </a>

              <a
                href="mailto:kushwith03@gmail.com"
                className="flex items-center gap-2 px-3 py-1.5 min-h-[44px] sm:min-h-0 rounded-lg bg-[#FDFCF9] dark:bg-[#121417] hover:border-emerald-600/50 dark:hover:border-white/[0.2] text-stone-700 dark:text-zinc-300 transition-colors border border-[#E5E0D5] dark:border-white/[0.08] text-xs font-mono"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                <span>kushwith03@gmail.com</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3-Tab Architecture Console */}
          <motion.div
            className="mt-12 lg:mt-0 lg:col-span-5 relative flex justify-center items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <SpotlightCard className="relative w-full max-w-md bg-[#FDFCF9] dark:bg-[#121417] rounded-2xl border border-[#E5E0D5] dark:border-white/[0.08] shadow-md shadow-stone-900/5">
              {/* Console Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#EFECE4] dark:bg-[#181B20] border-b border-[#E5E0D5] dark:border-white/[0.06]">
                <div className="flex items-center gap-2 text-[11px] font-mono text-stone-600 dark:text-zinc-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                  <span className="tracking-wider uppercase font-semibold">SPEC // BLR</span>
                </div>

                <div className="flex items-center gap-1 bg-[#E5E0D5]/80 dark:bg-[#0B0C0E] p-0.5 rounded-lg border border-[#E5E0D5] dark:border-white/[0.06] text-[11px] font-mono">
                  {(
                    [
                      { id: "profile", label: "overview" },
                      { id: "code", label: "stack.ts" },
                      { id: "impact", label: "impact" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        activeTab === tab.id
                          ? "bg-[#FDFCF9] dark:bg-[#181B20] text-stone-900 dark:text-zinc-100 font-semibold shadow-sm"
                          : "text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-200"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {activeTab === "profile" ? (
                <div className="p-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#E5E0D5] dark:border-white/[0.1]">
                      <Image
                        src="/profile.jpg"
                        alt="R Khushwith Kumar"
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                        priority
                      />
                    </div>
                    <div>
                      <p className="text-base font-bold text-stone-900 dark:text-zinc-100">
                        Khushwith Kumar
                      </p>
                      <p className="text-xs font-mono text-emerald-700 dark:text-emerald-400 mt-0.5">
                        Software Engineer (iBank &amp; WRB)
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                        Standard Chartered • RNSIT B.E. (CSE)
                      </p>
                    </div>
                  </div>

                  {/* 3 Metric Pills */}
                  <div className="grid grid-cols-3 gap-2.5 text-center tabular-nums">
                    <div className="p-3 rounded-xl bg-[#F9F8F5] dark:bg-[#0B0C0E] border border-[#E5E0D5] dark:border-white/[0.06]">
                      <p className="text-lg font-bold font-mono text-stone-900 dark:text-zinc-100">
                        8.57
                      </p>
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-stone-500 dark:text-zinc-400 mt-0.5">
                        CGPA
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F9F8F5] dark:bg-[#0B0C0E] border border-[#E5E0D5] dark:border-white/[0.06]">
                      <p className="text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
                        277+
                      </p>
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-stone-500 dark:text-zinc-400 mt-0.5">
                        DSA (Java)
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F9F8F5] dark:bg-[#0B0C0E] border border-[#E5E0D5] dark:border-white/[0.06]">
                      <p className="text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
                        SCB
                      </p>
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-stone-500 dark:text-zinc-400 mt-0.5">
                        iBank APIs
                      </p>
                    </div>
                  </div>

                  {/* Core Architecture Badges */}
                  <div className="pt-4 border-t border-[#E5E0D5] dark:border-white/[0.06] flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#EFECE4] dark:bg-[#181B20] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.06]">
                      Java &amp; Spring Boot
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#EFECE4] dark:bg-[#181B20] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.06]">
                      Node.js &amp; Express
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#EFECE4] dark:bg-[#181B20] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.06]">
                      PostgreSQL &amp; Redis
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#EFECE4] dark:bg-[#181B20] text-stone-700 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.06]">
                      Azure DevOps &amp; AWS
                    </span>
                  </div>
                </div>
              ) : activeTab === "code" ? (
                <div className="p-5 font-mono text-xs text-stone-800 dark:text-zinc-200 space-y-2 overflow-x-auto leading-relaxed">
                  <div className="text-stone-400 dark:text-zinc-500">{"// System Architecture Spec"}</div>
                  <div>
                    <span className="text-amber-700 dark:text-amber-400">const</span>{" "}
                    <span className="text-emerald-700 dark:text-emerald-400">engineer</span> = &#123;
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-500 dark:text-zinc-400">name:</span>{" "}
                    <span className="text-stone-900 dark:text-zinc-100">&quot;R Khushwith Kumar&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-500 dark:text-zinc-400">primaryLangs:</span> [
                    <span className="text-emerald-700 dark:text-emerald-400">&quot;Java&quot;</span>,{" "}
                    <span className="text-emerald-700 dark:text-emerald-400">&quot;SQL&quot;</span>,{" "}
                    <span className="text-emerald-700 dark:text-emerald-400">&quot;JavaScript&quot;</span>,{" "}
                    <span className="text-emerald-700 dark:text-emerald-400">&quot;Python&quot;</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-500 dark:text-zinc-400">coreBackend:</span> [
                    <span className="text-amber-700 dark:text-amber-400">&quot;Spring Boot&quot;</span>,{" "}
                    <span className="text-amber-700 dark:text-amber-400">&quot;JPA&quot;</span>,{" "}
                    <span className="text-amber-700 dark:text-amber-400">&quot;PostgreSQL&quot;</span>,{" "}
                    <span className="text-amber-700 dark:text-amber-400">&quot;Redis&quot;</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-500 dark:text-zinc-400">dsaProblems:</span>{" "}
                    <span className="text-stone-900 dark:text-zinc-100">&quot;277+ Solved (Java)&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-stone-500 dark:text-zinc-400">cloudAndOps:</span> [
                    <span className="text-emerald-700 dark:text-emerald-400">&quot;Azure DevOps&quot;</span>,{" "}
                    <span className="text-emerald-700 dark:text-emerald-400">&quot;AWS S3&quot;</span>,{" "}
                    <span className="text-emerald-700 dark:text-emerald-400">&quot;GitHub Actions&quot;</span>],
                  </div>
                  <div>&#125;;</div>
                </div>
              ) : (
                <div className="p-5 grid grid-cols-2 gap-3 tabular-nums">
                  {impactMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3.5 rounded-xl bg-[#F9F8F5] dark:bg-[#0B0C0E] border border-[#E5E0D5] dark:border-white/[0.06]"
                    >
                      <p className="text-xl font-extrabold font-mono text-emerald-700 dark:text-emerald-400">
                        {m.value}
                      </p>
                      <p className="text-xs font-bold text-stone-900 dark:text-zinc-100 mt-1">
                        {m.label}
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-zinc-400 mt-0.5 leading-snug">
                        {m.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
