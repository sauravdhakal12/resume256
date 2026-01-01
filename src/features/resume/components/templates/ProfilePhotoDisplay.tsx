import { ProfilePhoto } from '@/lib/types';
import { PhotoConfig } from '@/features/resume/utils/template-metadata';

interface ProfilePhotoDisplayProps {
  photo?: ProfilePhoto;
  name: string;
  config?: PhotoConfig;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Reusable profile photo display component for resume templates
 * Handles rendering the photo with appropriate shape and fallback
 */
export default function ProfilePhotoDisplay({
  photo,
  name,
  config,
  className = '',
  style,
}: ProfilePhotoDisplayProps) {
  // Don't render if no photo or no photo data
  if (!photo?.data) {
    return null;
  }

  // Get shape styles based on config
  const getShapeStyle = (): React.CSSProperties => {
    const shape = config?.shape || 'circle';
    switch (shape) {
      case 'circle':
        return { borderRadius: '50%' };
      case 'rounded':
        return { borderRadius: '12px' };
      case 'square':
      default:
        return { borderRadius: '4px' };
    }
  };

  // Get size from config or use defaults
  const maxWidth = config?.maxSize?.width || 120;
  const maxHeight = config?.maxSize?.height || 120;

  return (
    <div
      className={`overflow-hidden flex-shrink-0 ${className}`}
      style={{
        width: maxWidth,
        height: maxHeight,
        ...getShapeStyle(),
        ...style,
      }}
    >
      {/* Using img tag for PDF compatibility and data URL support */}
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
        onError={(e) => {
          // Hide broken images gracefully
          e.currentTarget.parentElement!.style.display = 'none';
        }}
      />
    </div>
  );
}
