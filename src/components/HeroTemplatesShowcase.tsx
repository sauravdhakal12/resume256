"use client";

import React, { useEffect, useState, useRef, useMemo, Suspense } from "react";
import { ResumeTheme } from "@/lib/types";
import { getTemplateComponent } from "@/lib/template-registry";
import { demoResumeContent } from "@/lib/demo-resumes";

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

// Memoize TemplatePreview to prevent unnecessary re-renders
const TemplatePreview = React.memo(({ theme }: { theme: ResumeTheme }) => {
  return (
    <div className="relative overflow-hidden max-w-full">
      {/* Scaled preview canvas - increased height to show more of the template */}
      <div className="w-full max-w-[360px] h-[464px] sm:max-w-[400px] sm:h-[512px] overflow-hidden">
        <Suspense fallback={
          <div className="w-full h-full flex items-center justify-center bg-white">
            <div className="animate-pulse text-gray-400">Loading...</div>
          </div>
        }>
          <div className="origin-top-left scale-[0.462] sm:scale-[0.513]">
            <div className="w-[780px] max-w-none">
              {/* Each template renders at its natural width; we scale the whole canvas down */}
              {/* The inner container has a white background to avoid transparency artifacts */}
              <div className="bg-white">
                {React.createElement(getTemplateComponent(theme), { content: demoResumeContent })}
              </div>
            </div>
          </div>
        </Suspense>
      </div>
    </div>
  );
});

TemplatePreview.displayName = 'TemplatePreview';

export default function HeroTemplatesShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Use Intersection Observer to only animate when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 } // Trigger when 10% visible
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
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
        {isVisible && <TemplatePreview theme={currentTheme.value} />}
      </div>
    </div>
  );
}
