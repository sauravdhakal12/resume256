import { Play } from 'lucide-react';

interface VideoPlayButtonProps {
    onClick: () => void;
    colors?: {
        primary: string;
        primaryLight: string;
    };
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

/**
 * VideoPlayButton Component
 * 
 * A reusable play button component for video introductions in resume templates.
 * Features theme-aware styling, hover effects, and accessibility support.
 */
export default function VideoPlayButton({
    onClick,
    colors,
    size = 'md',
    className = '',
}: VideoPlayButtonProps) {
    const sizeClasses = {
        sm: 'w-10 h-10',
        md: 'w-12 h-12',
        lg: 'w-14 h-14',
    };

    const iconSizes = {
        sm: 18,
        md: 22,
        lg: 26,
    };

    return (
        <button
            onClick={onClick}
            className={`group relative inline-flex items-center justify-center ${sizeClasses[size]} rounded-full transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-lg hover:shadow-xl ${className}`}
            style={{
                backgroundColor: colors?.primary || '#3b82f6',
                color: 'white',
            }}
            aria-label="Play video introduction"
            title="Watch Video Introduction"
            type="button"
        >
            {/* Pulsing background effect */}
            <span
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"
                style={{ backgroundColor: colors?.primaryLight || '#93c5fd' }}
            />

            {/* Play icon */}
            <Play
                size={iconSizes[size]}
                fill="white"
                className="relative z-10 transition-transform duration-300 group-hover:scale-110"
            />

            <style jsx>{`
        @keyframes ping {
          0% {
            transform: scale(1);
            opacity: 0.5;
          }
          75%, 100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        .group-hover\\:animate-ping {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
        </button>
    );
}
