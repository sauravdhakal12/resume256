'use client';

import React, { createContext, useContext, ReactNode, CSSProperties } from 'react';
import { SECTION_DELAYS } from './index';

/**
 * Animation context value
 */
interface AnimationContextValue {
  enabled: boolean;
  getAnimationClass: (type: AnimationType) => string;
  getAnimationProps: (type: AnimationType, options?: AnimationOptions) => AnimationProps;
}

/**
 * Animation types supported by the system
 */
export type AnimationType = 'header' | 'section' | 'item' | 'border' | 'accent';

/**
 * Options for animation props
 */
interface AnimationOptions {
  delay?: keyof typeof SECTION_DELAYS | number;
  index?: number;
}

/**
 * Props returned by getAnimationProps
 */
interface AnimationProps {
  className: string;
  style: CSSProperties;
}

/**
 * CSS class mapping for animation types
 */
const ANIMATION_CLASSES: Record<AnimationType, string> = {
  header: 'resume-animate-header',
  section: 'resume-animate-section',
  item: 'resume-animate-item',
  border: 'resume-animate-border',
  accent: 'resume-animate-accent',
};

/**
 * Default context value (animations disabled)
 */
const defaultContextValue: AnimationContextValue = {
  enabled: false,
  getAnimationClass: () => '',
  getAnimationProps: () => ({ className: '', style: {} }),
};

/**
 * Animation Context
 */
const AnimationContext = createContext<AnimationContextValue>(defaultContextValue);

/**
 * Animation Provider Props
 */
interface AnimationProviderProps {
  children: ReactNode;
  enabled?: boolean;
}

/**
 * AnimationProvider - Wrap your template with this to enable animations
 * 
 * @example
 * ```tsx
 * <AnimationProvider enabled={animationEnabled}>
 *   <div id="resume-content">
 *     <Header />
 *     <SummarySection />
 *   </div>
 * </AnimationProvider>
 * ```
 */
export function AnimationProvider({ children, enabled = true }: AnimationProviderProps) {
  const getAnimationClass = (type: AnimationType): string => {
    if (!enabled) return '';
    return ANIMATION_CLASSES[type] || '';
  };

  const getAnimationProps = (type: AnimationType, options?: AnimationOptions): AnimationProps => {
    if (!enabled) {
      return { className: '', style: {} };
    }

    const className = ANIMATION_CLASSES[type] || '';
    let delay = 0;

    // Calculate delay from options
    if (options?.delay !== undefined) {
      if (typeof options.delay === 'string' && options.delay in SECTION_DELAYS) {
        delay = SECTION_DELAYS[options.delay];
      } else if (typeof options.delay === 'number') {
        delay = options.delay;
      }
    }

    // Calculate staggered delay for items
    if (type === 'item' && options?.index !== undefined) {
      delay = Math.min(0.1 + (options.index * 0.08), 0.5);
    }

    const style: CSSProperties = delay > 0 ? { animationDelay: `${delay}s` } : {};

    return { className, style };
  };

  const value: AnimationContextValue = {
    enabled,
    getAnimationClass,
    getAnimationProps,
  };

  return (
    <AnimationContext.Provider value={value}>
      {children}
    </AnimationContext.Provider>
  );
}

/**
 * useAnimation - Hook to access animation context
 * 
 * @example
 * ```tsx
 * function MySection() {
 *   const { getAnimationProps } = useAnimation();
 *   const animProps = getAnimationProps('section', { delay: 'summary' });
 *   
 *   return (
 *     <section className={animProps.className} style={animProps.style}>
 *       ...
 *     </section>
 *   );
 * }
 * ```
 */
export function useAnimation() {
  return useContext(AnimationContext);
}

/**
 * Helper function to merge animation props with existing props
 */
export function mergeAnimationProps(
  animProps: AnimationProps,
  existingClassName?: string,
  existingStyle?: CSSProperties
): { className: string; style: CSSProperties } {
  return {
    className: [animProps.className, existingClassName].filter(Boolean).join(' '),
    style: { ...existingStyle, ...animProps.style },
  };
}
