import { useEffect, useState, useRef } from 'react';

interface UseScrollSpyOptions {
  /**
   * Array of section IDs to track
   */
  sectionIds: string[];
  
  /**
   * Root margin for IntersectionObserver (default: '-20% 0px -35% 0px')
   * This ensures the active section is the one most visible in the viewport
   */
  rootMargin?: string;
  
  /**
   * Threshold for IntersectionObserver (default: 0.1)
   */
  threshold?: number;
  
  /**
   * Enable smooth scroll behavior when clicking navigation links
   */
  smoothScroll?: boolean;
}

/**
 * Custom hook to track which section is currently visible in the viewport
 * Uses IntersectionObserver to detect section visibility and update active state
 * 
 * @param options - Configuration options for scroll spy
 * @returns Object with activeSection ID and scrollToSection function
 * 
 * @example
 * const { activeSection, scrollToSection } = useScrollSpy({
 *   sectionIds: ['contact', 'summary', 'skills', 'experience', 'education', 'projects'],
 * });
 */
export function useScrollSpy({
  sectionIds,
  rootMargin = '-20% 0px -35% 0px',
  threshold = 0.1,
  smoothScroll = true,
}: UseScrollSpyOptions) {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isScrollingRef = useRef(false);

  useEffect(() => {
    // Clean up previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Track which sections are currently intersecting
    const visibleSections = new Map<string, number>();

    // Create new intersection observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Skip updates during programmatic scrolling
        if (isScrollingRef.current) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Store intersection ratio for this section
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            // Remove section when it's no longer visible
            visibleSections.delete(entry.target.id);
          }
        });

        // Find the most visible section (highest intersection ratio)
        if (visibleSections.size > 0) {
          let maxRatio = 0;
          let mostVisibleSection = '';

          visibleSections.forEach((ratio, sectionId) => {
            if (ratio > maxRatio) {
              maxRatio = ratio;
              mostVisibleSection = sectionId;
            }
          });

          if (mostVisibleSection) {
            setActiveSection(mostVisibleSection);
          }
        }
      },
      {
        rootMargin,
        threshold: [threshold, 0.25, 0.5, 0.75, 1.0],
      }
    );

    // Observe all sections
    sectionIds.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element && observerRef.current) {
        observerRef.current.observe(element);
      }
    });

    // Cleanup
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [sectionIds, rootMargin, threshold]);

  /**
   * Smoothly scroll to a specific section
   * @param sectionId - The ID of the section to scroll to
   */
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    // Temporarily disable observer updates during programmatic scroll
    isScrollingRef.current = true;
    
    // Immediately set active section for instant feedback
    setActiveSection(sectionId);

    // Scroll to section
    element.scrollIntoView({
      behavior: smoothScroll ? 'smooth' : 'auto',
      block: 'start',
    });

    // Re-enable observer updates after scroll completes
    // Use longer timeout for smooth scroll animation
    setTimeout(() => {
      isScrollingRef.current = false;
    }, smoothScroll ? 1000 : 100);
  };

  return {
    activeSection,
    scrollToSection,
  };
}
