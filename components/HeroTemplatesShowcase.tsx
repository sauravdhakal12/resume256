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
import CorporateTemplate from "@/components/resume-templates/CorporateTemplate";
import ConsultingTemplate from "@/components/resume-templates/ConsultingTemplate";
import AcademicTemplate from "@/components/resume-templates/AcademicTemplate";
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

// Best templates for hero showcase - ordered by relevance and professionalism
const themes: { value: ResumeTheme; label: string }[] = [
    { value: "executive", label: "Executive" },
  { value: "professional", label: "Professional" },
  { value: "classicats", label: "Classic ATS" },
  { value: "sidebarpro", label: "Sidebar Pro" },
  { value: "atsoptimized", label: "ATS Optimized" },
  { value: "minimal", label: "Minimal" },
  { value: "corporate", label: "Corporate" },
  { value: "consulting", label: "Consulting" },
  { value: "academic", label: "Academic" },
  { value: "googleswe", label: "FAANG SWE" },
  { value: "amazonlp", label: "Leadership Focused" },
  { value: "hybridats", label: "Hybrid ATS" },
  { value: "simpleats", label: "Simple ATS" },
  { value: "metrics", label: "Metrics Focused" },
  { value: "compact", label: "Compact" },
  { value: "creative", label: "Creative" },
  { value: "modern", label: "Modern" },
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
        {theme === "corporate" && <CorporateTemplate content={demoResumeContent} />}
        {theme === "consulting" && <ConsultingTemplate content={demoResumeContent} />}
        {theme === "academic" && <AcademicTemplate content={demoResumeContent} />}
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
    <div className="relative overflow-hidden max-w-full">
      {/* Scaled preview canvas - increased height to show more of the template */}
      <div className="w-full max-w-[360px] h-[464px] sm:max-w-[400px] sm:h-[512px] overflow-hidden">
        <div className="origin-top-left scale-[0.462] sm:scale-[0.513]">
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
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const currentTheme = themes[currentIndex];

  return (
    <div className="relative">
      {/* Only render ONE template at a time */}
      <TemplatePreview theme={currentTheme.value} />
    </div>
  );
}
