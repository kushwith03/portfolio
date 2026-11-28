"use client";

import React, { useState } from "react";
import { TypeAnimation } from "react-type-animation";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  FileDown,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

interface HeroProps {
  onOpenResume?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [activeTab, setActiveTab] = useState<"profile" | "code">("profile");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center bg-[#f8fafc] dark:bg-[#030712] overflow-hidden bg-grid-subtle transition-colors duration-300 pt-20 pb-16"
    >
      {/* Ambient Iridescent Lighting Mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-15%] right-[-10%] w-[650px] h-[650px] bg-sky-400/[0.05] dark:bg-sky-500/[0.12] rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-[25%] left-[-15%] w-[550px] h-[550px] bg-indigo-400/[0.04] dark:bg-indigo-600/[0.1] rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[20%] w-[450px] h-[450px] bg-purple-400/[0.04] dark:bg-purple-600/[0.08] rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column: Headline, Bio & Primary CTAs */}
          <motion.div
            className="w-full lg:col-span-7 relative z-20 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Pill Badge */}
            <motion.div variants={itemVariants} className="inline-block">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium shadow-sm backdrop-blur-xl">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-mono text-xs tracking-tight">Available for Software Roles</span>
                <span className="text-slate-400 dark:text-slate-600">•</span>
                <span className="text-sky-600 dark:text-sky-400 text-xs font-semibold">Bengaluru, IN</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-6 text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
            >
              <span>Hi, I&apos;m </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 dark:from-sky-400 dark:via-indigo-400 dark:to-purple-400">
                Khushwith
              </span>
              <div className="mt-2 text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold font-mono min-h-[1.3em] flex items-center">
                <span className="text-sky-600 dark:text-sky-400 inline-block">
                  <TypeAnimation
                    sequence={[
                      "Java & Spring Boot Engineer",
                      1500,
                      "Digital Banking Microservices",
                      1500,
                      "Node.js & PostgreSQL Architect",
                      1500,
                      "250+ DSA in Java",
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
              className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed font-normal"
            >
              Software Engineer at <strong>Standard Chartered</strong> &amp; CSE (Data Science) graduate from <strong>RNSIT (8.57 CGPA)</strong>. Building enterprise microservices with <strong>Java 17, Spring Boot &amp; PostgreSQL</strong>, CI/CD pipelines, and full-stack systems.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-start items-center"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 rounded-xl shadow-lg shadow-sky-500/20 transition-all group border border-sky-400/30"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.button
                type="button"
                onClick={onOpenResume}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white/80 dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.1] border border-slate-300/80 dark:border-white/[0.12] rounded-xl transition-all shadow-sm backdrop-blur-xl group cursor-pointer"
              >
                <FileDown className="mr-2 h-4 w-4 text-sky-500 dark:text-sky-400 group-hover:scale-110 transition-transform" />
                <span>Resume / CV</span>
              </motion.button>
            </motion.div>

            {/* Social Proof & Quick Repositories */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center justify-start gap-3 pt-6 border-t border-slate-200/80 dark:border-white/[0.08]"
            >
              <a
                href="https://github.com/kushwith03"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-white transition-all border border-slate-200/80 dark:border-white/[0.06] text-xs font-mono"
              >
                <Github className="h-4 w-4 text-sky-400" />
                <span>github/kushwith03</span>
              </a>

              <a
                href="https://www.linkedin.com/in/kushwith03/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-white transition-all border border-slate-200/80 dark:border-white/[0.06] text-xs font-mono"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>linkedin/kushwith03</span>
              </a>

              <a
                href="mailto:kushwith03@gmail.com"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-white transition-all border border-slate-200/80 dark:border-white/[0.06] text-xs font-mono"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span>kushwith03@gmail.com</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Developer Terminal & Bento Card */}
          <motion.div
            className="mt-14 lg:mt-0 lg:col-span-5 relative flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {/* Ambient Spotlight */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-3xl opacity-20 dark:opacity-30 blur-2xl group-hover:opacity-40 transition duration-1000" />

            {/* Terminal Container */}
            <div className="relative w-full max-w-md bg-white dark:bg-[#070e20]/95 backdrop-blur-2xl rounded-3xl border border-slate-200/90 dark:border-white/[0.12] shadow-xl dark:shadow-2xl overflow-hidden">
              
              {/* Terminal Window Header with Interactive Tab Switcher */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-100/80 dark:bg-white/[0.03] border-b border-slate-200/80 dark:border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>

                <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-black/40 p-1 rounded-xl border border-slate-300/40 dark:border-white/[0.05] text-[11px] font-mono">
                  <button
                    onClick={() => setActiveTab("profile")}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      activeTab === "profile"
                        ? "bg-white dark:bg-white/[0.15] text-sky-600 dark:text-sky-300 shadow-sm font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    profile.json
                  </button>
                  <button
                    onClick={() => setActiveTab("code")}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      activeTab === "code"
                        ? "bg-white dark:bg-white/[0.15] text-sky-600 dark:text-sky-300 shadow-sm font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    stack.ts
                  </button>
                </div>
              </div>

              {/* Tab 1: Profile Bento View */}
              {activeTab === "profile" ? (
                <div className="p-6 space-y-5">
                  {/* Avatar & Title Row */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-sky-400/40 shadow-md">
                      <Image
                        src="/profile.jpg"
                        alt="R Khushwith Kumar"
                        fill
                        className="object-cover object-top"
                        priority
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        Khushwith Kumar
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      </h3>
                      <p className="text-xs font-mono text-sky-600 dark:text-sky-400 mt-0.5">
                        Software Engineer (iBank &amp; WRB)
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Standard Chartered • RNSIT B.E. (CSE)
                      </p>
                    </div>
                  </div>

                  {/* 3 Metric Pills */}
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06]">
                      <p className="text-lg font-bold font-mono text-sky-500 dark:text-sky-400">
                        8.57
                      </p>
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                        CGPA
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06]">
                      <p className="text-lg font-bold font-mono text-indigo-500 dark:text-indigo-400">
                        250+
                      </p>
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                        DSA (Java)
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06]">
                      <p className="text-lg font-bold font-mono text-emerald-500 dark:text-emerald-400">
                        SCB
                      </p>
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                        iBank APIs
                      </p>
                    </div>
                  </div>

                  {/* Core Architecture Badges */}
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/20">
                      Java 17 &amp; Spring Boot
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                      Node.js &amp; Express
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20">
                      PostgreSQL &amp; Redis
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20">
                      Azure DevOps &amp; AWS
                    </span>
                  </div>
                </div>
              ) : (
                /* Code Snippet Tab */
                <div className="p-5 font-mono text-xs text-slate-800 dark:text-slate-200 space-y-2 overflow-x-auto">
                  <div className="text-slate-400 dark:text-slate-500">{"// System Architecture Spec"}</div>
                  <div>
                    <span className="text-purple-500 dark:text-purple-400">const</span>{" "}
                    <span className="text-sky-500 dark:text-sky-400">engineer</span> = &#123;
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-600 dark:text-slate-400">name:</span>{" "}
                    <span className="text-emerald-500 dark:text-emerald-400">&quot;R Khushwith Kumar&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-600 dark:text-slate-400">primaryLangs:</span> [
                    <span className="text-amber-500 dark:text-amber-400">&quot;Java 17&quot;</span>,{" "}
                    <span className="text-amber-500 dark:text-amber-400">&quot;SQL&quot;</span>,{" "}
                    <span className="text-amber-500 dark:text-amber-400">&quot;JavaScript&quot;</span>,{" "}
                    <span className="text-amber-500 dark:text-amber-400">&quot;Python&quot;</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-600 dark:text-slate-400">coreBackend:</span> [
                    <span className="text-amber-500 dark:text-amber-400">&quot;Spring Boot&quot;</span>,{" "}
                    <span className="text-amber-500 dark:text-amber-400">&quot;JPA&quot;</span>,{" "}
                    <span className="text-amber-500 dark:text-amber-400">&quot;PostgreSQL&quot;</span>,{" "}
                    <span className="text-amber-500 dark:text-amber-400">&quot;Redis&quot;</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-600 dark:text-slate-400">dsaProblems:</span>{" "}
                    <span className="text-emerald-500 dark:text-emerald-400">&quot;250+ Solved (Java)&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-600 dark:text-slate-400">cloudAndOps:</span> [
                    <span className="text-amber-500 dark:text-amber-400">&quot;Azure DevOps&quot;</span>,{" "}
                    <span className="text-amber-500 dark:text-amber-400">&quot;AWS S3&quot;</span>,{" "}
                    <span className="text-amber-500 dark:text-amber-400">&quot;GitHub Actions&quot;</span>],
                  </div>
                  <div>&#125;;</div>
                </div>
              )}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;


