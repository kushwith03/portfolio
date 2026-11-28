"use client";

import React, { useState, useEffect } from "react";
import {
  Github,
  Flame,
  ArrowUpRight,
  FolderGit2,
  RefreshCw,
} from "lucide-react";
import { motion } from "framer-motion";
import { fetchPortfolioStats } from "../lib/statsClient";
import SpotlightCard from "./SpotlightCard";

interface StatsData {
  github: {
    public_repos: number;
    followers: number;
    languages: Array<{ name: string; percentage: number; color: string }>;
    recent_repos: Array<{
      name: string;
      language: string;
      description: string;
      url: string;
    }>;
  };
  leetcode: {
    total_solved: number;
    target: number;
    breakdown: {
      easy: { count: number; total: number; label: string; color: string; bg: string };
      medium: { count: number; total: number; label: string; color: string; bg: string };
      hard: { count: number; total: number; label: string; color: string; bg: string };
    };
    categories: Array<{ name: string; solved: number; progress: number }>;
    primary_lang: string;
    ranking_percentile: string;
  };
  timestamp: string;
}

const defaultStats: StatsData = {
  github: {
    public_repos: 24,
    followers: 3,
    languages: [
      { name: "HTML", percentage: 30, color: "#e34c26" },
      { name: "TypeScript", percentage: 25, color: "#3178c6" },
      { name: "JavaScript", percentage: 20, color: "#f7df1e" },
      { name: "Java / Python / Other", percentage: 25, color: "#f89820" },
    ],
    recent_repos: [
      {
        name: "Autonomous-Vehicle",
        language: "Python",
        description: "End-to-end perception & deep autoencoder simulation in CARLA",
        url: "https://github.com/kushwith03/Autonomous-Vehicle",
      },
      {
        name: "ai-resume-builder",
        language: "JavaScript",
        description: "Dynamic AI resume generator with Gemini API & PDF export",
        url: "https://github.com/kushwith03/ai-resume-builder",
      },
      {
        name: "blogspace",
        language: "Node.js",
        description: "MVC-based REST API platform with PostgreSQL & JWT auth",
        url: "https://github.com/kushwith03/blogspace",
      },
      {
        name: "portfolio",
        language: "TypeScript",
        description: "Production Next.js 14 engineering showcase & AI assistant",
        url: "https://github.com/kushwith03/portfolio",
      },
    ],
  },
  leetcode: {
    total_solved: 277,
    target: 300,
    breakdown: {
      easy: { count: 143, total: 978, label: "Easy", color: "text-emerald-400", bg: "bg-emerald-500" },
      medium: { count: 118, total: 2152, label: "Medium", color: "text-amber-400", bg: "bg-amber-500" },
      hard: { count: 16, total: 994, label: "Hard", color: "text-rose-400", bg: "bg-rose-500" },
    },
    categories: [
      { name: "Arrays & Hashing (Java)", solved: 64, progress: 92 },
      { name: "Binary Trees & Graphs", solved: 52, progress: 84 },
      { name: "Two Pointers & Binary Search", solved: 48, progress: 88 },
      { name: "Dynamic Programming", solved: 42, progress: 78 },
      { name: "Stacks, Queues & Heaps", solved: 46, progress: 85 },
    ],
    primary_lang: "Java",
    ranking_percentile: "Rank #586,607",
  },
  timestamp: new Date().toISOString(),
};

const EngineeringStats: React.FC = () => {
  const [stats, setStats] = useState<StatsData>(defaultStats);
  const [isLoading, setIsLoading] = useState(false);

  const fetchStats = async (forceRefresh = false) => {
    try {
      setIsLoading(true);
      const data = (await fetchPortfolioStats(forceRefresh)) as Partial<StatsData>;
      if (data.github && data.leetcode) {
        setStats(data as StatsData);
      }
    } catch {
      // Graceful fallback to defaultStats
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats(false);
  }, []);

  const totalSolved = Math.max(1, stats.leetcode.total_solved);
  const easyPct = Math.round((stats.leetcode.breakdown.easy.count / totalSolved) * 100);
  const medPct = Math.round((stats.leetcode.breakdown.medium.count / totalSolved) * 100);
  const hardPct = Math.max(0, 100 - easyPct - medPct);

  return (
    <section
      id="engineering-stats"
      className="py-24 bg-[#F3F1EC] dark:bg-[#0E1013] transition-colors duration-300 border-b border-[#E5E0D5] dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400">
            05 / Live Telemetry
          </span>
          <div className="h-px flex-1 bg-zinc-200 dark:bg-white/[0.08]" />
          <button
            type="button"
            onClick={() => fetchStats(true)}
            title="Refresh Live Metrics"
            aria-label="Refresh Live Metrics"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-[#121417] border border-zinc-200 dark:border-white/[0.08] text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <RefreshCw className={`h-3 w-3 ${isLoading ? "animate-spin text-emerald-500" : ""}`} />
            <span>Sync</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-[-0.02em]">
            GitHub &amp; LeetCode Metrics
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
            Live activity pulled from GitHub REST API and LeetCode GraphQL.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT BENTO: GitHub Telemetry (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full bg-[#FDFCF9] dark:bg-[#121417] rounded-2xl p-6 sm:p-8 border border-[#E5E0D5] dark:border-white/[0.08] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white dark:bg-[#181B20] text-zinc-900 dark:text-zinc-100 rounded-xl border border-zinc-200 dark:border-white/[0.08]">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      GitHub Activity
                    </h3>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      @kushwith03
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 tabular-nums">
                  <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] text-xs font-mono">
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">{stats.github.public_repos}</span>
                    <span className="text-zinc-500 dark:text-zinc-400 ml-1">Repos</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] text-xs font-mono">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{stats.github.followers}</span>
                    <span className="text-zinc-500 dark:text-zinc-400 ml-1">Followers</span>
                  </div>
                </div>
              </div>

              {/* Language Bar */}
              <div className="my-6">
                <div className="flex justify-between items-center text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2.5">
                  <span>Language Distribution (Public Repos)</span>
                  <span className="text-emerald-600 dark:text-emerald-400">Live</span>
                </div>

                <div className="h-2.5 w-full bg-zinc-200 dark:bg-[#0B0C0E] rounded-full overflow-hidden flex">
                  {stats.github.languages.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                      className="h-full"
                      title={`${lang.name}: ${lang.percentage}%`}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 tabular-nums">
                  {stats.github.languages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-1.5 text-xs font-mono">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium">
                        {lang.name}
                      </span>
                      <span className="text-zinc-500 dark:text-zinc-400">{lang.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pinned Repositories */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 flex items-center gap-1.5">
                  <FolderGit2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Pinned Repositories</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stats.github.recent_repos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-white dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] hover:border-emerald-500/40 transition-colors group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {repo.name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1">
                        {repo.description}
                      </p>
                      <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-mono rounded bg-zinc-100 dark:bg-[#121417] text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]">
                        {repo.language}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            </SpotlightCard>
          </motion.div>

          {/* RIGHT BENTO: LeetCode DSA Benchmark (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="h-full bg-[#FDFCF9] dark:bg-[#121417] rounded-2xl p-6 sm:p-8 border border-[#E5E0D5] dark:border-white/[0.08] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E5E0D5] dark:border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white dark:bg-[#181B20] text-amber-500 rounded-xl border border-[#E5E0D5] dark:border-white/[0.08]">
                    <Flame className="h-5 w-5" />
                  </div>
                  <div>
                    <a
                      href="https://leetcode.com/u/kushwith_03/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-bold text-stone-900 dark:text-zinc-100 hover:text-amber-600 dark:hover:text-amber-400 inline-flex items-center gap-1 transition-colors"
                    >
                      <span>LeetCode DSA</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <p className="text-xs font-mono text-stone-500 dark:text-zinc-400">
                      @kushwith_03 • {stats.leetcode.primary_lang}
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-mono font-semibold border border-amber-500/20 tabular-nums">
                  {stats.leetcode.ranking_percentile}
                </span>
              </div>

              {/* Total Solved Hero Banner */}
              <div className="my-6 p-5 rounded-xl bg-white dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] tabular-nums">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Total Problems Solved
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 font-mono">
                    {stats.leetcode.total_solved}
                  </span>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    / {stats.leetcode.breakdown.easy.total + stats.leetcode.breakdown.medium.total + stats.leetcode.breakdown.hard.total}
                  </span>
                </div>

                {/* Proportional Difficulty Bar */}
                <div className="mt-4 h-2 w-full bg-zinc-200 dark:bg-[#0B0C0E] rounded-full overflow-hidden flex">
                  <div style={{ width: `${easyPct}%` }} className="h-full bg-emerald-500" title={`Easy: ${easyPct}%`} />
                  <div style={{ width: `${medPct}%` }} className="h-full bg-amber-500" title={`Medium: ${medPct}%`} />
                  <div style={{ width: `${hardPct}%` }} className="h-full bg-rose-500" title={`Hard: ${hardPct}%`} />
                </div>
              </div>

              {/* Difficulty Badges */}
              <div className="grid grid-cols-3 gap-3 mb-6 tabular-nums">
                <div className="p-3 rounded-xl bg-white dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] text-center">
                  <p className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">Easy</p>
                  <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100 font-mono mt-0.5">
                    {stats.leetcode.breakdown.easy.count}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] text-center">
                  <p className="text-xs font-mono font-semibold text-amber-600 dark:text-amber-400">Medium</p>
                  <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100 font-mono mt-0.5">
                    {stats.leetcode.breakdown.medium.count}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white dark:bg-[#181B20] border border-zinc-200 dark:border-white/[0.06] text-center">
                  <p className="text-xs font-mono font-semibold text-rose-600 dark:text-rose-400">Hard</p>
                  <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100 font-mono mt-0.5">
                    {stats.leetcode.breakdown.hard.count}
                  </p>
                </div>
              </div>

              {/* Topic Breakdown */}
              <div className="space-y-3 tabular-nums">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Core DSA Focus Areas
                </p>

                {stats.leetcode.categories.map((cat) => (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium">{cat.name}</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{cat.solved} Solved</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-200 dark:bg-[#0B0C0E] rounded-full overflow-hidden">
                      <div
                        style={{ width: `${cat.progress}%` }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EngineeringStats;
