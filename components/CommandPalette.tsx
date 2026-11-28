"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  ArrowRight,
  FileText,
  Sun,
  Moon,
  Copy,
  Github,
  Linkedin,
  Code2,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "./ToastContext";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
  onToggleTheme: () => void;
  isDark: boolean;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: React.ElementType;
  action: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onToggleTheme,
  isDark,
}) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { showToast } = useToast();

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-about",
        label: "Go to Background",
        hint: "01",
        group: "Navigation",
        icon: ArrowRight,
        action: () => {
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-experience",
        label: "Go to Experience & Stack",
        hint: "02",
        group: "Navigation",
        icon: ArrowRight,
        action: () => {
          document.querySelector("#skills")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-projects",
        label: "Go to Featured Systems",
        hint: "04",
        group: "Navigation",
        icon: ArrowRight,
        action: () => {
          document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-stats",
        label: "Go to Live Telemetry",
        hint: "05",
        group: "Navigation",
        icon: ArrowRight,
        action: () => {
          document.querySelector("#engineering-stats")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        hint: "06",
        group: "Navigation",
        icon: ArrowRight,
        action: () => {
          document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "act-resume",
        label: "Open Resume / CV Modal",
        hint: "PDF",
        group: "Actions",
        icon: FileText,
        action: () => {
          onClose();
          onOpenResume?.();
        },
      },
      {
        id: "act-email",
        label: "Copy Email (kushwith03@gmail.com)",
        hint: "Copy",
        group: "Actions",
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText("kushwith03@gmail.com");
          showToast("Copied kushwith03@gmail.com");
          onClose();
        },
      },
      {
        id: "act-theme",
        label: isDark ? "Switch to Warm Cream Mode" : "Switch to Carbon Dark Mode",
        hint: "Theme",
        group: "Actions",
        icon: isDark ? Sun : Moon,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "ext-github",
        label: "Open GitHub (@kushwith03)",
        hint: "External",
        group: "Profiles",
        icon: Github,
        action: () => {
          window.open("https://github.com/kushwith03", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-leetcode",
        label: "Open LeetCode (@kushwith_03)",
        hint: "External",
        group: "Profiles",
        icon: Code2,
        action: () => {
          window.open("https://leetcode.com/u/kushwith_03/", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-linkedin",
        label: "Open LinkedIn",
        hint: "External",
        group: "Profiles",
        icon: Linkedin,
        action: () => {
          window.open("https://www.linkedin.com/in/kushwith03/", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [isDark, onClose, onOpenResume, onToggleTheme, showToast]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      return;
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [filtered, isOpen, onClose, selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          className="fixed inset-0 z-[110] flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/40 dark:bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-lg bg-[#FDFCF9] dark:bg-[#121417] border border-[#E5E0D5] dark:border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden z-10"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5E0D5] dark:border-white/[0.08]">
              <Search className="h-4 w-4 text-stone-400 dark:text-zinc-500 flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="flex-1 bg-transparent text-sm text-stone-900 dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs font-mono text-stone-500 dark:text-zinc-400">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                        active
                          ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                          : "text-stone-700 dark:text-zinc-300 hover:bg-[#EFECE4] dark:hover:bg-[#181B20]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 opacity-75" />
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-stone-400 dark:text-zinc-500">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#EFECE4]/60 dark:bg-[#0B0C0E] border-t border-[#E5E0D5] dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-stone-500 dark:text-zinc-400">
              <span>↑↓ navigate • ↵ select</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
