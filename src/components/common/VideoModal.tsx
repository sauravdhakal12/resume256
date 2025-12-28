'use client';

import { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { getVideoEmbedUrl, getVideoPlatform } from '@/lib/utils/video-utils';

interface VideoModalProps {
    videoUrl: string;
    isOpen: boolean;
    onClose: () => void;
}

export default function VideoModal({ videoUrl, isOpen, onClose }: VideoModalProps) {
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            onClose();
        }
    }, [onClose]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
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

    const modalContent = (
        <>
            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .video-modal-backdrop {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .video-modal-content {
          animation: scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
            <div
                className="video-modal-backdrop fixed inset-0 z-[999999] flex items-center justify-center p-5 bg-black/50 backdrop-blur-xl"
                onClick={onClose}
            >
                <div
                    className="video-modal-content relative w-full max-w-[900px] rounded-2xl overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-200 hover:scale-110"
                        type="button"
                        aria-label="Close video"
                    >
                        <X size={24} />
                    </button>

                    {/* Video Container - 16:9 Aspect Ratio */}
                    <div className="relative w-full pb-[56.25%]">
                        {embedUrl ? (
                            platform === 'direct' ? (
                                <video
                                    className="absolute inset-0 w-full h-full"
                                    controls
                                    src={embedUrl}
                                >
                                    Your browser does not support the video tag.
                                </video>
                            ) : (
                                <iframe
                                    className="absolute inset-0 w-full h-full rounded-2xl"
                                    src={embedUrl}
                                    title="Video introduction"
                                    frameBorder="0"
                                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            )
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-2xl">
                                <div className="text-center p-8">
                                    <p className="text-gray-600 mb-2">Unable to load video</p>
                                    <a
                                        href={videoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-brand-primary-hover hover:underline"
                                    >
                                        Open in new tab
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );

    // Render to document.body using portal
    return typeof window !== 'undefined' ? createPortal(modalContent, document.body) : null;
}
