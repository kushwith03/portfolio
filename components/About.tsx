"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Database, Cpu } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Java & Spring Boot Microservices",
    description:
      "Engineering digital banking REST APIs with Spring Boot, Spring Data JPA, and JDBC, backed by 277+ LeetCode DSA problems solved.",
  },
  {
    icon: Database,
    title: "Node.js, PostgreSQL & Redis",
    description:
      "Designing normalized relational schemas, B-tree indexing, JWT authentication, and low-latency caching layers.",
  },
  {
    icon: Cpu,
    title: "Cloud, CI/CD & Applied AI",
    description:
      "Standardizing Azure DevOps & GitHub Actions pipelines, AWS S3/CloudFront edge caching, and PyTorch computer vision systems.",
  },
];

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 bg-[#F5F1E8] dark:bg-[#0B0C0E] transition-colors duration-300 border-b border-[#DED6C6] dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
        >
          {/* Editorial Section Header */}
          <div className="flex items-center gap-3 mb-10">
            <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
              01 / Background
            </span>
            <div className="h-px flex-1 bg-zinc-200 dark:bg-white/[0.08]" />
          </div>

          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left Column: Editorial Narrative */}
            <div className="lg:col-span-6 mb-12 lg:mb-0">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-zinc-50 tracking-[-0.02em] leading-tight mb-6">
                Driven by precision, <br />
                <span className="font-serif italic font-normal text-stone-600 dark:text-zinc-400">
                  built for production scale.
                </span>
              </h2>

              <div className="space-y-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a Software Engineer at{" "}
                  <strong className="text-zinc-900 dark:text-zinc-200 font-semibold">
                    Standard Chartered
                  </strong>{" "}
                  (Digital Banking &amp; WRB) with a B.E. in Computer Science &amp; Engineering (Data Science) from{" "}
                  <strong className="text-zinc-900 dark:text-zinc-200 font-semibold">
                    RNSIT, Bengaluru (8.57 CGPA)
                  </strong>
                  . My core strengths center around Java, Spring Boot, PostgreSQL, and algorithmic problem solving.
                </p>
                <p>
                  At Standard Chartered, I build microservices for the flagship iBanking platform, remediate critical CVEs across core repositories, and automate CI/CD pipelines in Azure DevOps. Previously, during my full-stack internship at{" "}
                  <strong className="text-zinc-900 dark:text-zinc-200 font-semibold">
                    ATSPL
                  </strong>
                  , I shipped 5+ production features with React.js, Node.js, and PostgreSQL, and cut asset latency by 35% via AWS S3, CloudFront, and Cloudflare.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center font-mono font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 group transition-colors text-xs uppercase tracking-wider"
                >
                  <span>Let&apos;s connect and build together</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Right Column: Architectural Pillar Ledger */}
            <div className="lg:col-span-6 bg-[#FAF7F0] dark:bg-[#121417] rounded-2xl border border-[#DED6C6] dark:border-white/[0.08] divide-y divide-[#E5DEC9] dark:divide-white/[0.06]">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="p-6 flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-zinc-100 dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-base">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
