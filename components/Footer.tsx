"use client";

import React, { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Eye, ArrowUp, Code2 } from "lucide-react";
import { fetchPortfolioStats } from "../lib/statsClient";

const Footer: React.FC = () => {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    fetchPortfolioStats(false)
      .then((data) => {
        const res = data as { success?: boolean; visits?: number };
        if (res.success && typeof res.visits === "number") setVisits(res.visits);
      })
      .catch(() => {
        // Ignore footer stats failure
      });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { href: "https://github.com/kushwith03", icon: Github, label: "GitHub" },
    {
      href: "https://www.linkedin.com/in/kushwith03/",
      icon: Linkedin,
      label: "LinkedIn",
    },
    {
      href: "https://leetcode.com/u/kushwith_03/",
      icon: Code2,
      label: "LeetCode",
    },
    { href: "mailto:kushwith03@gmail.com", icon: Mail, label: "Email" },
  ];

  return (
    <footer className="bg-[#F3F1EC] dark:bg-[#0E1013] border-t border-[#E5E0D5] dark:border-white/[0.08] transition-colors duration-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand / Bio */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-[#181B20] text-emerald-600 dark:text-emerald-400 border border-zinc-200 dark:border-white/[0.06]">
                <Code2 className="h-4 w-4" />
              </div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                R Khushwith Kumar
              </h3>
            </div>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
              Software Engineer building resilient backend microservices and full-stack systems.
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#121417] text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-zinc-200 dark:border-white/[0.08] transition-colors"
                  aria-label={link.label}
                >
                  <link.icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white transition-colors flex items-center gap-1.5 text-xs font-mono font-semibold"
              aria-label="Back to Top"
            >
              <ArrowUp className="h-4 w-4" />
              <span className="hidden sm:inline">Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200/80 dark:border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <p>© {new Date().getFullYear()} R Khushwith Kumar • Bengaluru, India</p>

          {typeof visits === "number" && (
            <div className="flex items-center gap-2 bg-[#FAFAF8] dark:bg-[#121417] px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] tabular-nums">
              <Eye className="h-3.5 w-3.5 text-emerald-500" />
              <span>{visits.toLocaleString()} views</span>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
