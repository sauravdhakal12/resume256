"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { ResumeTheme } from "@/lib/types";
import { getDemoContentForTemplate } from "@/lib/demo-personas";

// Eagerly import all templates for hero showcase - predictable cycling, better UX
import ExecutiveTemplate from "@/components/templates/definitions/ExecutiveTemplate";
import ProfessionalTemplate from "@/components/templates/definitions/ProfessionalTemplate";
import ClassicATSTemplate from "@/components/templates/definitions/ClassicATSTemplate";
import SidebarProTemplate from "@/components/templates/definitions/SidebarProTemplate";
import ATSOptimizedTemplate from "@/components/templates/definitions/ATSOptimizedTemplate";
import MinimalTemplate from "@/components/templates/definitions/MinimalTemplate";
import CorporateTemplate from "@/components/templates/definitions/CorporateTemplate";
import ConsultingTemplate from "@/components/templates/definitions/ConsultingTemplate";
import AcademicTemplate from "@/components/templates/definitions/AcademicTemplate";
import FAANGSWETemplate from "@/components/templates/definitions/FAANGSWETemplate";
import LeadershipFocusedTemplate from "@/components/templates/definitions/LeadershipFocusedTemplate";
import HybridATSTemplate from "@/components/templates/definitions/HybridATSTemplate";
import SimpleATSTemplate from "@/components/templates/definitions/SimpleATSTemplate";
import MetricsTemplate from "@/components/templates/definitions/MetricsTemplate";
import CompactTemplate from "@/components/templates/definitions/CompactTemplate";
import CreativeTemplate from "@/components/templates/definitions/CreativeTemplate";
import ModernTemplate from "@/components/templates/definitions/ModernTemplate";
import ImpactTemplate from "@/components/templates/definitions/ImpactTemplate";
import { ResumeContent } from "@/lib/types";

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
  { value: "faaangswe", label: "FAANG SWE" },
  { value: "leadership", label: "Leadership Focused" },
  { value: "hybridats", label: "Hybrid ATS" },
  { value: "simpleats", label: "Simple ATS" },
  { value: "metrics", label: "Metrics Focused" },
  { value: "compact", label: "Compact" },
  { value: "creative", label: "Creative" },
  { value: "modern", label: "Modern" },
];

// Template component map (allow animationEnabled prop for all, like /demo)
const templateComponents: Record<ResumeTheme, React.ComponentType<{ content: ResumeContent; colorScheme?: string; animationEnabled?: boolean }>> = {
  executive: ExecutiveTemplate,
  professional: ProfessionalTemplate,
  classicats: ClassicATSTemplate,
  sidebarpro: SidebarProTemplate,
  atsoptimized: ATSOptimizedTemplate,
  minimal: MinimalTemplate,
  corporate: CorporateTemplate,
  consulting: ConsultingTemplate,
  academic: AcademicTemplate,
  faaangswe: FAANGSWETemplate,
  leadership: LeadershipFocusedTemplate,
  hybridats: HybridATSTemplate,
  simpleats: SimpleATSTemplate,
  metrics: MetricsTemplate,
  compact: CompactTemplate,
  creative: CreativeTemplate,
  modern: ModernTemplate,
  impact: ImpactTemplate,
  // Fallback for templates not in hero showcase
  technical: ProfessionalTemplate,
  cyberpunk: ProfessionalTemplate,
};

// Memoize TemplatePreview to prevent unnecessary re-renders
const TemplatePreview = React.memo(({ theme }: { theme: ResumeTheme }) => {
  const TemplateComponent = templateComponents[theme] || ProfessionalTemplate;
  return (
    <div className="relative overflow-hidden max-w-full">
      {/* Scaled preview canvas - increased height to show more of the template */}
      <div className="w-full max-w-[360px] h-[464px] sm:max-w-[400px] sm:h-[512px] overflow-hidden">
        <div className="origin-top-left scale-[0.462] sm:scale-[0.513]">
          <div className="w-[780px] max-w-none">
            {/* Each template renders at its natural width; we scale the whole canvas down */}
            {/* The inner container has a white background to avoid transparency artifacts */}
            <div className="bg-white">
              <TemplateComponent content={getDemoContentForTemplate(theme)} animationEnabled={false} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}, (prevProps, nextProps) => {
  // Only re-render when theme actually changes
  return prevProps.theme === nextProps.theme;
});

TemplatePreview.displayName = 'TemplatePreview';

export default function HeroTemplatesShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true); // Start visible for immediate render
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Use Intersection Observer to pause when off-screen (performance optimization)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 } // Trigger when 10% visible
    );

    const currentContainer = containerRef.current;
    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer);
      }
    };
  }, []);

  // Auto-cycle through templates only when visible
  useEffect(() => {
    if (!isVisible) {
      // Clear interval when not visible to save resources
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % themes.length);
    }, 4000); // Increased from 3s to 4s to reduce render frequency

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isVisible]);

  const currentTheme = useMemo(() => themes[currentIndex], [currentIndex]);

  return (
    <div ref={containerRef} className="relative">
      {/* Animated wrapper with key to trigger re-mount animation */}
      <div
        key={currentIndex}
        className="animate-fadeInScale"
      >
        <TemplatePreview theme={currentTheme.value} />
      </div>
    </div>
  );
}
