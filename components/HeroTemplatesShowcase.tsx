"use client";

import { useRef, useEffect, useState } from "react";
import ProfessionalTemplate from "@/components/resume-templates/ProfessionalTemplate";
import ModernTemplate from "@/components/resume-templates/ModernTemplate";
import MinimalTemplate from "@/components/resume-templates/MinimalTemplate";
import CreativeTemplate from "@/components/resume-templates/CreativeTemplate";
import ExecutiveTemplate from "@/components/resume-templates/ExecutiveTemplate";
import TechnicalTemplate from "@/components/resume-templates/TechnicalTemplate";
import CompactTemplate from "@/components/resume-templates/CompactTemplate";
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
      </div>
    </div>
  );

  return (
    <div className="relative bg-white rounded-2xl shadow-2xl ring-1 ring-gray-200 dark:ring-gray-700 overflow-hidden max-w-full">
      {/* Scaled preview canvas */}
      <div className="w-full max-w-[450px] h-[300px] sm:max-w-[500px] sm:h-[330px] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <div className="origin-top-left scale-[0.577] sm:scale-[0.641]">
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
