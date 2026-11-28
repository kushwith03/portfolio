"use client";

import React, { useEffect, useState } from "react";

const sections = [
  { id: "hero", num: "00", label: "Intro" },
  { id: "about", num: "01", label: "Background" },
  { id: "skills", num: "02", label: "Experience & Stack" },
  { id: "projects", num: "04", label: "Systems" },
  { id: "engineering-stats", num: "05", label: "Telemetry" },
  { id: "contact", num: "06", label: "Contact" },
];

const SectionRail: React.FC = () => {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollPos = window.scrollY + 240;
        let current = "hero";
        for (const s of sections) {
          const el = document.getElementById(s.id);
          if (el && scrollPos >= el.offsetTop) {
            current = s.id;
          }
        }
        setActive((prev) => (prev !== current ? current : prev));
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside
      aria-label="Section index"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
    >
      {sections.map((s) => {
        const isCurrent = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={`Jump to ${s.label}`}
            className="group flex items-center gap-2.5 text-[10px] font-mono"
          >
            <span
              className={`px-2 py-0.5 rounded border transition-all ${
                isCurrent
                  ? "opacity-100 bg-[#FDFCF9] dark:bg-[#121417] text-emerald-700 dark:text-emerald-400 border-[#E5E0D5] dark:border-white/[0.1] shadow-sm"
                  : "opacity-0 group-hover:opacity-100 bg-[#FDFCF9] dark:bg-[#121417] text-stone-600 dark:text-zinc-300 border-[#E5E0D5] dark:border-white/[0.08]"
              }`}
            >
              {s.num} {s.label}
            </span>
            <span
              className={`h-1.5 rounded-full transition-all ${
                isCurrent
                  ? "w-5 bg-emerald-600 dark:bg-emerald-400"
                  : "w-2 bg-stone-300 dark:bg-zinc-700 group-hover:w-3.5 group-hover:bg-stone-500 dark:group-hover:bg-zinc-500"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
};

export default SectionRail;
