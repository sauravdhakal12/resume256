'use client';

import { useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { getVideoEmbedUrl, getVideoPlatform } from '@/lib/utils/video-utils';

interface VideoModalProps {
    videoUrl: string;
    isOpen: boolean;
    onClose: () => void;
}

/**
 * VideoModal Component
 * 
 * A reusable modal for displaying video content from various platforms.
 * Supports YouTube, Vimeo, Loom, and direct video links.
 */
export default function VideoModal({ videoUrl, isOpen, onClose }: VideoModalProps) {
    // Handle ESC key to close modal
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            onClose();
        }
    }, [onClose]);

    // Add/remove event listeners
    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, handleKeyDown]);

    if (!isOpen) return null;

    const embedUrl = getVideoEmbedUrl(videoUrl);
    const platform = getVideoPlatform(videoUrl);

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Video introduction"
        >
            <div
                className="relative w-full max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-200 hover:scale-110"
                    aria-label="Close video"
                >
                    <X size={24} />
                </button>

                {/* Video Container */}
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    {embedUrl ? (
                        platform === 'direct' ? (
                            <video
                                className="absolute inset-0 w-full h-full"
                                controls
                                autoPlay
                                src={embedUrl}
                            >
                                Your browser does not support the video tag.
                            </video>
                        ) : (
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src={`${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1`}
                                title="Video introduction"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        )
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                            <div className="text-center p-8">
                                <p className="text-gray-600 dark:text-gray-400 mb-2">
                                    Unable to load video
                                </p>
                                <a
                                    href={videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    Open in new tab
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
        </div>
    );
}
