'use client';

import ProfilePhotoDisplay from '@/features/resume/components/templates/ProfilePhotoDisplay';
import { ProfilePhoto } from '@/lib/types';
import { PhotoConfig } from '@/features/resume/utils/template-metadata';

interface AnimatedPhotoProps {
  photo?: ProfilePhoto;
  name: string;
  config?: PhotoConfig;
  enabled?: boolean;
  colors: {
    primary: string;
    primaryLight: string;
    primaryLighter: string;
  };
}

/**
 * AnimatedPhoto - Profile photo with optional rotating gradient border
 * 
 * When enabled, wraps the photo in a rotating conic gradient border using the color scheme.
 * When disabled, renders a static border using the primary color.
 * 
 * Uses the existing ProfilePhotoDisplay component internally.
 * 
 * @example
 * <AnimatedPhoto
 *   photo={content.contact.profilePhoto}
 *   name={content.contact.name}
 *   config={photoConfig}
 *   enabled={animationEnabled}
 *   colors={{
 *     primary: colors.primary,
 *     primaryLight: colors.primaryLight,
 *     primaryLighter: colors.primaryLighter,
 *   }}
 * />
 */
export function AnimatedPhoto({
  photo,
  name,
  config,
  enabled = true,
  colors,
}: AnimatedPhotoProps) {
  // Don't render if no photo
  if (!photo?.data) {
    return null;
  }

  const width = config?.maxSize?.width || 120;
  const height = config?.maxSize?.height || 120;

  // Animated version with rotating gradient border
  if (enabled) {
    return (
      <div
        className="resume-animate-scale resume-photo-border-rotate"
        style={{
          '--resume-border-color-1': colors.primary,
          '--resume-border-color-2': colors.primaryLight,
          '--resume-border-color-3': colors.primaryLighter,
        } as React.CSSProperties}
      >
        <div
          className="resume-photo-inner"
          style={{ width, height }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.data}
            alt={`${name}'s profile photo`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>
      </div>
    );
  }

  // Static version with solid border
  return (
    <ProfilePhotoDisplay
      photo={photo}
      name={name}
      config={config}
      style={{
        border: `3px solid ${colors.primary}`,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      }}
    />
  );
}
