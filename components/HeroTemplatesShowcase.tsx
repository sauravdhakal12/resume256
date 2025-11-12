"use client";

import React, { useEffect, useState, useMemo } from "react";
import { ResumeTheme } from "@/lib/types";
import { getTemplateComponent } from "@/lib/template-registry";
import { generateStableEncryptedContent } from "@/lib/demo-resumes";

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
  // Generate stable encrypted data based on theme name for SSR/CSR consistency
  const encryptedContent = useMemo(() => generateStableEncryptedContent(theme), [theme]);

  return (
    <div className="relative overflow-hidden max-w-full">
      {/* Scaled preview canvas - increased height to show more of the template */}
      <div className="w-full max-w-[360px] h-[464px] sm:max-w-[400px] sm:h-[512px] overflow-hidden">
        <div className="origin-top-left scale-[0.462] sm:scale-[0.513]">
          <div className="w-[780px] max-w-none">
            {/* Each template renders at its natural width; we scale the whole canvas down */}
            {/* The inner container has a white background to avoid transparency artifacts */}
            <div className="bg-white">
              {React.createElement(getTemplateComponent(theme), { content: encryptedContent })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroTemplatesShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-cycle through templates
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % themes.length);
        setIsAnimating(false);
      }, 300); // Duration of fade-out
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const currentTheme = themes[currentIndex];

  return (
    <div className="relative">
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
