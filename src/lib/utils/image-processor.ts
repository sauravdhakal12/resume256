/**
 * Client-side image processing utility for profile photos
 * 
 * Handles resizing, compression, and base64 encoding for profile photos
 * before they are embedded in the encrypted resume content.
 */

import { ProfilePhoto } from '@/lib/types';

// Maximum dimensions for profile photos (keeps file size reasonable)
export const MAX_PHOTO_WIDTH = 400;
export const MAX_PHOTO_HEIGHT = 400;
export const MAX_PHOTO_SIZE_KB = 500; // Maximum file size in KB before processing
export const JPEG_QUALITY = 0.85; // JPEG compression quality (0-1)

// Accepted MIME types for profile photos
export const ACCEPTED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export type AcceptedMimeType = typeof ACCEPTED_MIME_TYPES[number];

export interface ImageProcessingResult {
  success: true;
  photo: ProfilePhoto;
  originalSize: number;
  processedSize: number;
}

export interface ImageProcessingError {
  success: false;
  error: string;
  code: 'INVALID_TYPE' | 'FILE_TOO_LARGE' | 'PROCESSING_FAILED' | 'INVALID_IMAGE';
}

export type ProcessImageResult = ImageProcessingResult | ImageProcessingError;

/**
 * Validate that a file is an accepted image type
 */
export function isValidImageType(file: File): file is File & { type: AcceptedMimeType } {
  return ACCEPTED_MIME_TYPES.includes(file.type as AcceptedMimeType);
}

/**
 * Read file as data URL (base64)
 */
function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Load an image from a data URL
 */
function loadImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = dataUrl;
  });
}

/**
 * Calculate new dimensions maintaining aspect ratio
 */
function calculateResizedDimensions(
  width: number,
  height: number,
  maxWidth: number,
  maxHeight: number
): { width: number; height: number } {
  // If image is already small enough, keep original dimensions
  if (width <= maxWidth && height <= maxHeight) {
    return { width, height };
  }

  const aspectRatio = width / height;

  if (width > height) {
    // Landscape: constrain by width
    const newWidth = Math.min(width, maxWidth);
    return {
      width: newWidth,
      height: Math.round(newWidth / aspectRatio),
    };
  } else {
    // Portrait or square: constrain by height
    const newHeight = Math.min(height, maxHeight);
    return {
      width: Math.round(newHeight * aspectRatio),
      height: newHeight,
    };
  }
}

/**
 * Resize and compress image using canvas
 */
async function resizeAndCompressImage(
  img: HTMLImageElement,
  targetWidth: number,
  targetHeight: number,
  quality: number = JPEG_QUALITY
): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context not available');
  }

  // Enable high-quality image scaling
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Draw the image scaled to fit the canvas
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  // Convert to JPEG for better compression (WebP support varies)
  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Extract base64 data and MIME type from a data URL
 */
function parseDataUrl(dataUrl: string): { data: string; mimeType: AcceptedMimeType } {
  // Data URL format: data:[<mediatype>][;base64],<data>
  const matches = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
  
  if (!matches) {
    throw new Error('Invalid data URL format');
  }

  return {
    data: dataUrl, // Keep full data URL for easy rendering
    mimeType: matches[1] as AcceptedMimeType,
  };
}

/**
 * Get approximate byte size of base64 data URL
 */
function getDataUrlSize(dataUrl: string): number {
  // Remove the data URL prefix to get raw base64
  const base64 = dataUrl.split(',')[1] || '';
  // Base64 encodes 3 bytes in 4 characters
  return Math.ceil((base64.length * 3) / 4);
}

/**
 * Process an image file for use as a profile photo
 * 
 * This function:
 * 1. Validates the file type
 * 2. Resizes the image to maximum dimensions
 * 3. Compresses to JPEG format
 * 4. Returns a ProfilePhoto object ready for encryption
 * 
 * @param file - The image file to process
 * @returns ProcessImageResult - Success with ProfilePhoto or error details
 */
export async function processProfilePhoto(file: File): Promise<ProcessImageResult> {
  try {
    // Validate file type
    if (!isValidImageType(file)) {
      return {
        success: false,
        error: `Invalid file type. Accepted types: ${ACCEPTED_MIME_TYPES.join(', ')}`,
        code: 'INVALID_TYPE',
      };
    }

    // Check initial file size (allow larger files, we'll compress them)
    const maxRawSize = MAX_PHOTO_SIZE_KB * 10 * 1024; // 5MB max for raw upload
    if (file.size > maxRawSize) {
      return {
        success: false,
        error: `File too large. Maximum size: ${(maxRawSize / 1024 / 1024).toFixed(1)}MB`,
        code: 'FILE_TOO_LARGE',
      };
    }

    // Read file as data URL
    const originalDataUrl = await readFileAsDataURL(file);

    // Load image to get dimensions
    const img = await loadImage(originalDataUrl);

    if (img.width === 0 || img.height === 0) {
      return {
        success: false,
        error: 'Invalid image: could not determine dimensions',
        code: 'INVALID_IMAGE',
      };
    }

    // Calculate target dimensions
    const { width: targetWidth, height: targetHeight } = calculateResizedDimensions(
      img.width,
      img.height,
      MAX_PHOTO_WIDTH,
      MAX_PHOTO_HEIGHT
    );

    // Resize and compress
    let processedDataUrl = await resizeAndCompressImage(img, targetWidth, targetHeight);

    // If still too large, reduce quality further
    let quality = JPEG_QUALITY;
    while (getDataUrlSize(processedDataUrl) > MAX_PHOTO_SIZE_KB * 1024 && quality > 0.4) {
      quality -= 0.1;
      processedDataUrl = await resizeAndCompressImage(img, targetWidth, targetHeight, quality);
    }

    // Parse the final data URL
    const { data, mimeType } = parseDataUrl(processedDataUrl);

    const photo: ProfilePhoto = {
      data,
      mimeType,
      width: targetWidth,
      height: targetHeight,
    };

    return {
      success: true,
      photo,
      originalSize: file.size,
      processedSize: getDataUrlSize(processedDataUrl),
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error processing image',
      code: 'PROCESSING_FAILED',
    };
  }
}

/**
 * Create a placeholder avatar from initials
 */
export function generateInitialsAvatar(name: string, size: number = 200): string {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context not available');
  }

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#6366f1'); // Indigo
  gradient.addColorStop(1, '#8b5cf6'); // Purple

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Get initials (first letter of first and last name)
  const parts = name.trim().split(/\s+/);
  const initials = parts.length >= 2
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    : name.slice(0, 2).toUpperCase();

  // Draw text
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size * 0.4}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(initials, size / 2, size / 2);

  return canvas.toDataURL('image/png');
}

/**
 * Check if browser supports required APIs for image processing
 */
export function isImageProcessingSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof FileReader !== 'undefined' &&
    typeof document.createElement('canvas').getContext === 'function'
  );
}
