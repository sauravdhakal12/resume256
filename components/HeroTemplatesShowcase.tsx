"use client";

import { useRef, useEffect, useState } from "react";
import ProfessionalTemplate from "@/components/resume-templates/ProfessionalTemplate";
import ModernTemplate from "@/components/resume-templates/ModernTemplate";
import MinimalTemplate from "@/components/resume-templates/MinimalTemplate";
import CreativeTemplate from "@/components/resume-templates/CreativeTemplate";
import ExecutiveTemplate from "@/components/resume-templates/ExecutiveTemplate";
import TechnicalTemplate from "@/components/resume-templates/TechnicalTemplate";
import CompactTemplate from "@/components/resume-templates/CompactTemplate";
import CyberpunkTemplate from "@/components/resume-templates/CyberpunkTemplate";
import AnimeTemplate from "@/components/resume-templates/AnimeTemplate";
import RetroTemplate from "@/components/resume-templates/RetroTemplate";
import NeonTemplate from "@/components/resume-templates/NeonTemplate";
import CorporateTemplate from "@/components/resume-templates/CorporateTemplate";
import ConsultingTemplate from "@/components/resume-templates/ConsultingTemplate";
import AcademicTemplate from "@/components/resume-templates/AcademicTemplate";
import StartupTemplate from "@/components/resume-templates/StartupTemplate";
import ClassicATSTemplate from "@/components/resume-templates/ClassicATSTemplate";
import SidebarProTemplate from "@/components/resume-templates/SidebarProTemplate";
import LeadershipFocusedTemplate from "@/components/resume-templates/LeadershipFocusedTemplate";
import FAANGSWETemplate from "@/components/resume-templates/FAANGSWETemplate";
import ATSOptimizedTemplate from "@/components/resume-templates/ATSOptimizedTemplate";
import HybridATSTemplate from "@/components/resume-templates/HybridATSTemplate";
import MetricsTemplate from "@/components/resume-templates/MetricsTemplate";
import SimpleATSTemplate from "@/components/resume-templates/SimpleATSTemplate";
import { demoResumeContent } from "@/lib/demo-resumes";
import { ResumeTheme } from "@/lib/types";

const themes: { value: ResumeTheme; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "modern", label: "Modern" },
  { value: "minimal", label: "Minimal" },
  { value: "creative", label: "Creative" },
  { value: "executive", label: "Executive" },
  { value: "technical", label: "Technical" },
  { value: "compact", label: "Compact" },
  { value: "cyberpunk", label: "Cyberpunk" },
  { value: "anime", label: "Anime" },
  { value: "retro", label: "Retro" },
  { value: "neon", label: "Neon" },
  { value: "corporate", label: "Corporate" },
  { value: "consulting", label: "Consulting" },
  { value: "academic", label: "Academic" },
  { value: "startup", label: "Startup" },
  { value: "classicats", label: "ClassicATS's Resume" },
  { value: "sidebarpro", label: "SidebarPro Resume" },
  { value: "amazonlp", label: "Leadership Focused" },
  { value: "googleswe", label: "FAANG SWE" },
  { value: "atsoptimized", label: "ATS Optimized" },
  { value: "hybridats", label: "Hybrid ATS" },
  { value: "metrics", label: "Metrics Focused" },
  { value: "simpleats", label: "Simple ATS" },
];

function TemplatePreview({ theme }: { theme: ResumeTheme }) {
  const common = (
    <div className="w-[780px] max-w-none">
      {/* Each template renders at its natural width; we scale the whole canvas down */}
      {/* The inner container has a white background to avoid transparency artifacts */}
      <div className="bg-white">
        {theme === "professional" && <ProfessionalTemplate content={demoResumeContent} />}
        {theme === "modern" && <ModernTemplate content={demoResumeContent} />}
        {theme === "minimal" && <MinimalTemplate content={demoResumeContent} />}
        {theme === "creative" && <CreativeTemplate content={demoResumeContent} />}
        {theme === "executive" && <ExecutiveTemplate content={demoResumeContent} />}
        {theme === "technical" && <TechnicalTemplate content={demoResumeContent} />}
        {theme === "compact" && <CompactTemplate content={demoResumeContent} />}
        {theme === "cyberpunk" && <CyberpunkTemplate content={demoResumeContent} />}
        {theme === "anime" && <AnimeTemplate content={demoResumeContent} />}
        {theme === "retro" && <RetroTemplate content={demoResumeContent} />}
        {theme === "neon" && <NeonTemplate content={demoResumeContent} />}
        {theme === "corporate" && <CorporateTemplate content={demoResumeContent} />}
        {theme === "consulting" && <ConsultingTemplate content={demoResumeContent} />}
        {theme === "academic" && <AcademicTemplate content={demoResumeContent} />}
        {theme === "startup" && <StartupTemplate content={demoResumeContent} />}
        {theme === "classicats" && <ClassicATSTemplate content={demoResumeContent} />}
        {theme === "sidebarpro" && <SidebarProTemplate content={demoResumeContent} />}
        {theme === "amazonlp" && <LeadershipFocusedTemplate content={demoResumeContent} />}
        {theme === "googleswe" && <FAANGSWETemplate content={demoResumeContent} />}
        {theme === "atsoptimized" && <ATSOptimizedTemplate content={demoResumeContent} />}
        {theme === "hybridats" && <HybridATSTemplate content={demoResumeContent} />}
        {theme === "metrics" && <MetricsTemplate content={demoResumeContent} />}
        {theme === "simpleats" && <SimpleATSTemplate content={demoResumeContent} />}
      </div>
    </div>
  );

  return (
    <div className="relative bg-white rounded-2xl shadow-2xl ring-1 ring-gray-200 dark:ring-gray-700 overflow-hidden max-w-full">
      {/* Scaled preview canvas */}
      <div className="w-full max-w-[450px] h-[300px] sm:max-w-[500px] sm:h-[330px] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <div className="origin-top-left scale-[0.577] sm:scale-[0.641] overflow-hidden">
          {common}
        </div>
      </div>
    </div>
  );
}

export default function HeroTemplatesShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-cycle through templates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % themes.length);
    }, 3500); // Change every 3.5 seconds

    return () => clearInterval(interval);
  }, []);

  const currentTheme = themes[currentIndex];

  return (
    <div className="relative">
      {/* Only render ONE template at a time */}
      <TemplatePreview theme={currentTheme.value} />

      {/* Template indicator dots */}
      <div className="flex justify-center gap-2 mt-4">
        {themes.map((t, idx) => (
          <button
            key={t.value}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? "bg-blue-600 dark:bg-blue-400 w-8"
                : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
            }`}
            aria-label={`View ${t.label} template`}
          />
        ))}
      </div>
    </div>
  );
}
