"use client";

import React, { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Menu, X, Code2, Sun, Moon, Github, Command } from "lucide-react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { twMerge } from "tailwind-merge";
import dynamic from "next/dynamic";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

interface NavbarProps {
  onOpenResume?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { scrollYProgress } = useScroll();
  const [isOpen, setIsOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const dark = stored === "dark" || (!stored && prefersDark);

    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const offset = 160;
        const scrollPos = window.scrollY + offset;
        let current = "";

        navLinks.forEach(({ href }) => {
          const section = document.querySelector(href) as HTMLElement | null;
          if (!section) return;

          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;

          if (scrollPos >= top && scrollPos < bottom) {
            current = section.id;
          }
        });

        if (current) {
          setActiveSection((prev) => (prev !== current ? current : prev));
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      setIsDark(next);
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!doc.startViewTransition) {
      applyTheme();
      return;
    }

    const dirClass = next ? "theme-to-dark" : "theme-to-light";
    document.documentElement.classList.add(dirClass);

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        applyTheme();
      });
    });

    transition.finished.finally(() => {
      document.documentElement.classList.remove("theme-to-dark", "theme-to-light");
    });
  };

  return (
    <>
      {/* Top scroll progress hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[80] bg-transparent">
        <motion.div
          className="h-full bg-emerald-600 dark:bg-emerald-500 origin-[0%]"
          style={{ scaleX: scrollYProgress }}
        />
      </div>

      {/* Floating Island Navigation Dock */}
      <header className="fixed top-4 sm:top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto flex items-center justify-between gap-3 sm:gap-5 px-3.5 sm:px-5 py-2 rounded-full bg-[#FDFCF9]/90 dark:bg-[#121417]/90 backdrop-blur-xl border border-[#E5E0D5] dark:border-white/[0.08] shadow-sm"
        >
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="flex items-center gap-2 cursor-pointer group pr-1"
          >
            <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#EFECE4] dark:bg-[#181B20] border border-[#E5E0D5] dark:border-white/[0.08]">
              <Code2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
            </div>
            <span className="hidden sm:inline font-bold text-sm tracking-tight text-stone-900 dark:text-zinc-100">
              Khushwith<span className="text-emerald-700 dark:text-emerald-400">.dev</span>
            </span>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#EFECE4]/80 dark:bg-[#0B0C0E] p-1 rounded-full border border-[#E5E0D5] dark:border-white/[0.06]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={twMerge(
                    "relative px-3.5 py-1 text-xs font-medium rounded-full transition-colors duration-200",
                    isActive
                      ? "text-white dark:text-zinc-950 font-semibold"
                      : "text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-island-active"
                      className="absolute inset-0 bg-stone-900 dark:bg-zinc-100 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPaletteOpen(true)}
              title="Quick Command Palette (Ctrl+K)"
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono rounded-full bg-[#EFECE4] dark:bg-[#181B20] text-stone-600 dark:text-zinc-300 border border-[#E5E0D5] dark:border-white/[0.08] hover:border-emerald-600/40 transition-colors"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-1 px-3 py-1 min-h-[44px] sm:min-h-0 text-xs font-mono font-medium rounded-full bg-[#EFECE4] dark:bg-[#181B20] hover:border-emerald-600/40 text-stone-800 dark:text-zinc-200 border border-[#E5E0D5] dark:border-white/[0.08] transition-colors cursor-pointer"
            >
              Resume
            </button>

            <a
              href="https://github.com/kushwith03"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center rounded-full text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 hover:bg-[#EFECE4] dark:hover:bg-[#181B20] transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>

            {/* Dark/Light Switch */}
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.92 }}
              className="p-2 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center rounded-full text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 hover:bg-[#EFECE4] dark:hover:bg-[#181B20] transition-colors"
              aria-label="Toggle Theme"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isDark ? "sun" : "moon"}
                  initial={{ y: -5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 5, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  {isDark ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4 text-stone-700" />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-stone-700 dark:text-zinc-300 hover:bg-[#EFECE4] dark:hover:bg-[#181B20]"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed top-20 left-4 right-4 z-50 md:hidden bg-[#FDFCF9] dark:bg-[#121417] border border-[#E5E0D5] dark:border-white/[0.08] rounded-2xl p-3 shadow-lg space-y-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={twMerge(
                  "block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  activeSection === link.href.slice(1)
                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold"
                    : "text-stone-700 dark:text-zinc-300 hover:bg-[#EFECE4] dark:hover:bg-[#181B20]"
                )}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {isPaletteOpen && (
        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onOpenResume={onOpenResume}
          onToggleTheme={toggleTheme}
          isDark={isDark}
        />
      )}
    </>
  );
};

export default Navbar;
