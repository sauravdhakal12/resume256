'use client';

import { ReactNode } from 'react';

interface AnimatedLinkProps {
  href: string;
  children: ReactNode;
  enabled?: boolean;
  className?: string;
  external?: boolean;
  hoverColor?: string;
}

/**
 * AnimatedLink - Link with optional animated underline on hover
 * 
 * @example
 * <AnimatedLink 
 *   href={`mailto:${email}`} 
 *   enabled={animationEnabled}
 *   hoverColor={colors.accentTextHover}
 * >
 *   {email}
 * </AnimatedLink>
 */
export function AnimatedLink({ 
  href,
  children,
  enabled = true, 
  className = '',
  external = false,
  hoverColor,
}: AnimatedLinkProps) {
  const linkClass = enabled 
    ? `transition-colors font-normal resume-link-animated ${className}`
    : `transition-colors font-normal ${className}`;

  const externalProps = external ? {
    target: '_blank',
    rel: 'noopener noreferrer',
  } : {};

  return (
    <a
      href={href}
      className={linkClass}
      style={{ color: 'inherit' }}
      onMouseEnter={hoverColor ? (e) => e.currentTarget.style.color = hoverColor : undefined}
      onMouseLeave={hoverColor ? (e) => e.currentTarget.style.color = 'inherit' : undefined}
      {...externalProps}
    >
      {children}
    </a>
  );
}
