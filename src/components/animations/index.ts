/**
 * Animation Components
 * 
 * Specialized React components for unique animation effects in resume templates.
 * 
 * For generic animations (sections, items, borders), use the AnimationProvider
 * context system from '@/lib/animations/animation-context'.
 * 
 * Usage:
 * ```tsx
 * import { AnimatedPhoto, AnimatedLink } from '@/components/animations';
 * 
 * <AnimatedPhoto 
 *   enabled={animationEnabled}
 *   photo={profilePhoto}
 *   colors={colorScheme}
 * />
 * 
 * <AnimatedLink 
 *   enabled={animationEnabled}
 *   href="mailto:example@email.com"
 * >
 *   Contact
 * </AnimatedLink>
 * ```
 */

export { AnimatedPhoto } from './AnimatedPhoto';
export { AnimatedLink } from './AnimatedLink';
