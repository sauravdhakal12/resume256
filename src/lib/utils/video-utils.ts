/**
 * Video Utilities
 * 
 * Helper functions for processing and validating video URLs from various platforms.
 */

/**
 * Supported video platforms
 */
export type VideoPlatform = 'youtube' | 'vimeo' | 'loom' | 'direct' | 'unknown';

/**
 * Detects the video platform from a URL
 */
export function getVideoPlatform(url: string): VideoPlatform {
    if (!url) return 'unknown';

    const lowerUrl = url.toLowerCase();

    if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be')) {
        return 'youtube';
    }
    if (lowerUrl.includes('vimeo.com')) {
        return 'vimeo';
    }
    if (lowerUrl.includes('loom.com')) {
        return 'loom';
    }
    if (lowerUrl.match(/\.(mp4|webm|ogg)$/i)) {
        return 'direct';
    }

    return 'unknown';
}

/**
 * Validates if a URL is a supported video URL
 */
export function isValidVideoUrl(url: string): boolean {
    if (!url) return false;

    try {
        const urlObj = new URL(url);
        const platform = getVideoPlatform(url);
        return platform !== 'unknown';
    } catch {
        return false;
    }
}

/**
 * Converts various video URLs to embeddable format
 * Returns null if URL cannot be converted
 */
export function getVideoEmbedUrl(url: string): string | null {
    if (!url) return null;

    const platform = getVideoPlatform(url);

    try {
        const urlObj = new URL(url);

        switch (platform) {
            case 'youtube': {
                // Handle youtube.com/watch?v=VIDEO_ID
                const searchParams = new URLSearchParams(urlObj.search);
                let videoId = searchParams.get('v');

                // Handle youtu.be/VIDEO_ID
                if (!videoId && urlObj.hostname === 'youtu.be') {
                    videoId = urlObj.pathname.slice(1);
                }

                if (videoId) {
                    return `https://www.youtube.com/embed/${videoId}`;
                }
                return null;
            }

            case 'vimeo': {
                // Handle vimeo.com/VIDEO_ID
                const videoId = urlObj.pathname.split('/').filter(Boolean)[0];
                if (videoId) {
                    return `https://player.vimeo.com/video/${videoId}`;
                }
                return null;
            }

            case 'loom': {
                // Handle loom.com/share/VIDEO_ID
                const pathParts = urlObj.pathname.split('/').filter(Boolean);
                const shareIndex = pathParts.indexOf('share');
                if (shareIndex !== -1 && pathParts[shareIndex + 1]) {
                    const videoId = pathParts[shareIndex + 1];
                    return `https://www.loom.com/embed/${videoId}`;
                }
                return null;
            }

            case 'direct': {
                // Return the direct URL as-is
                return url;
            }

            default:
                return null;
        }
    } catch {
        return null;
    }
}

/**
 * Formats a video URL for display (removes protocol and www)
 */
export function formatVideoUrlForDisplay(url: string): string {
    if (!url) return '';

    try {
        const urlObj = new URL(url);
        let displayUrl = urlObj.hostname + urlObj.pathname;

        // Remove www.
        displayUrl = displayUrl.replace(/^www\./, '');

        // Truncate if too long
        if (displayUrl.length > 40) {
            displayUrl = displayUrl.slice(0, 37) + '...';
        }

        return displayUrl;
    } catch {
        return url;
    }
}
