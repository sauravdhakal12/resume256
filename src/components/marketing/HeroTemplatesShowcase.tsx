"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { ResumeTheme, ResumeContent } from "@/lib/types";
import { getDemoContentForTemplate } from "@/lib/demo-personas";
import {
  ExecutiveTemplate,
  ProfessionalTemplate,
  ClassicATSTemplate,
  SidebarProTemplate,
  CorporateTemplate,
  ConsultingTemplate,
  AcademicTemplate,
  FAANGSWETemplate,
  LeadershipFocusedTemplate,
  SimpleATSTemplate,
  MetricsTemplate,
  ImpactTemplate
} from "@/components/templates/definitions";

// Best templates for hero showcase
const themes: ResumeTheme[] = [
  "sidebarpro",
  "professional",
  "corporate",
  "consulting",
  "executive",
  "classicats",
  "academic",
  "faaangswe",
  "leadership",
  "simpleats",
  "metrics",
  "impact"
];

// Template component map (allow animationEnabled prop for all, like /demo)
const templateComponents: Partial<Record<ResumeTheme, React.ComponentType<{ content: ResumeContent; colorScheme?: string; animationEnabled?: boolean }>>> = {
  executive: ExecutiveTemplate,
  professional: ProfessionalTemplate,
  classicats: ClassicATSTemplate,
  sidebarpro: SidebarProTemplate,
  corporate: CorporateTemplate,
  consulting: ConsultingTemplate,
  academic: AcademicTemplate,
  faaangswe: FAANGSWETemplate,
  leadership: LeadershipFocusedTemplate,
  simpleats: SimpleATSTemplate,
  metrics: MetricsTemplate,
  impact: ImpactTemplate,

};

// Memoize TemplatePreview to prevent unnecessary re-renders
const TemplatePreview = React.memo(({ theme }: { theme: ResumeTheme }) => {
  const TemplateComponent = templateComponents[theme] || ProfessionalTemplate;
  return (
    <div className="relative overflow-hidden max-w-full">
      {/* Scaled preview canvas - increased height to show more of the template */}
      <div className="w-full max-w-[90vw] sm:max-w-[400px] h-[464px] sm:h-[512px] overflow-hidden">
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

  const currentTheme = themes[currentIndex];

  return (
    <div ref={containerRef} className="relative">
      <div>
        <TemplatePreview theme={currentTheme} />
      </div>
    </div>
  );
}
