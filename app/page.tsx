"use client";

import React, { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import EngineeringStats from "../components/EngineeringStats";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import SectionRail from "../components/SectionRail";
import { ToastProvider } from "../components/ToastContext";

const Chatbot = dynamic(() => import("../components/Chatbot"), { ssr: false });
const ResumeModal = dynamic(() => import("../components/ResumeModal"), { ssr: false });
const RecruiterBrief = dynamic(() => import("../components/RecruiterBrief"), { ssr: false });

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [briefMode, setBriefMode] = useState(false);

  const openResume = useCallback(() => setIsResumeOpen(true), []);
  const closeResume = useCallback(() => setIsResumeOpen(false), []);

  useEffect(() => {
    window.addEventListener("open-resume-modal", openResume);
    return () => window.removeEventListener("open-resume-modal", openResume);
  }, [openResume]);

  return (
    <ToastProvider>
      <main id="main-content" className="min-h-screen bg-[#F9F8F5] dark:bg-[#0B0C0E] relative">
        <Navbar onOpenResume={openResume} />
        <Hero
          onOpenResume={openResume}
          briefMode={briefMode}
          onToggleBriefMode={() => setBriefMode((prev) => !prev)}
        />
        {briefMode ? (
          <RecruiterBrief
            onOpenResume={openResume}
            onExitBrief={() => setBriefMode(false)}
          />
        ) : (
          <>
            <SectionRail />
            <About />
            <Skills />
            <Projects />
            <EngineeringStats />
            <Contact />
          </>
        )}
        <Footer />
        <Chatbot />
        {isResumeOpen && <ResumeModal isOpen={isResumeOpen} onClose={closeResume} />}
      </main>
    </ToastProvider>
  );
}
