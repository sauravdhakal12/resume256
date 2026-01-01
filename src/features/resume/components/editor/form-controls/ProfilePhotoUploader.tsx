'use client';

import { useState, useRef, useCallback } from 'react';
import { ProfilePhoto, ResumeTheme } from '@/lib/types';
import {
  processProfilePhoto,
  ACCEPTED_MIME_TYPES,
  MAX_PHOTO_SIZE_KB,
  isImageProcessingSupported,
} from '@/lib/utils/image-processor';
import { templateSupportsProfilePhoto, getTemplatePhotoConfig, PhotoShape } from '@/features/resume/utils/template-metadata';
import { Button } from '@/components/ui';

interface ProfilePhotoUploaderProps {
  photo?: ProfilePhoto;
  theme: ResumeTheme;
  onPhotoChange: (photo: ProfilePhoto | undefined) => void;
  disabled?: boolean;
}

/**
 * Profile photo uploader component with preview, validation, and processing
 */
export default function ProfilePhotoUploader({
  photo,
  theme,
  onPhotoChange,
  disabled = false,
}: ProfilePhotoUploaderProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const photoConfig = getTemplatePhotoConfig(theme);
  const supportsPhoto = templateSupportsProfilePhoto(theme);

  // Get shape class based on template config
  const getShapeClass = (shape: PhotoShape | undefined): string => {
    switch (shape) {
      case 'circle':
        return 'rounded-full';
      case 'rounded':
        return 'rounded-xl';
      case 'square':
      default:
        return 'rounded-lg';
    }
  };

  const handleFileSelect = useCallback(async (file: File) => {
    setError(null);
    setIsProcessing(true);

    try {
      const result = await processProfilePhoto(file);
      
      if (result.success) {
        onPhotoChange(result.photo);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred while processing the image');
      console.error('Photo upload error:', err);
    } finally {
      setIsProcessing(false);
    }
  }, [onPhotoChange]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
    // Reset input so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleRemovePhoto = () => {
    onPhotoChange(undefined);
    setError(null);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  // Don't render if template doesn't support photos
  if (!supportsPhoto) {
    return null;
  }

  // Check browser support
  if (!isImageProcessingSupported()) {
    return (
      <div className="text-sm text-muted p-4 bg-warning/5 dark:bg-warning-hover/20 rounded-lg border border-warning/20 dark:border-warning-hover">
        <p>Profile photo upload is not supported in this browser.</p>
      </div>
    );
  }

  const shapeClass = getShapeClass(photoConfig?.shape);

  return (
    <div className="space-y-3">
      {/* Label */}
      <label className="block text-sm font-bold text-foreground">
        Profile Photo
        <span className="ml-2 font-normal text-muted">(optional)</span>
      </label>

      {/* Upload Area */}
      <div
        className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl transition-all duration-200 ${
          dragActive
            ? 'border-brand-primary bg-brand-primary/5'
            : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
        } ${disabled || isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={!disabled && !isProcessing ? handleButtonClick : undefined}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_MIME_TYPES.join(',')}
          onChange={handleInputChange}
          disabled={disabled || isProcessing}
          className="hidden"
          aria-label="Upload profile photo"
        />

        {photo?.data ? (
          /* Photo Preview */
          <div className="flex flex-col items-center gap-4">
            <div className={`relative w-24 h-24 overflow-hidden ${shapeClass} shadow-lg border-2 border-white dark:border-gray-700`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.data}
                alt="Profile photo preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // If image fails to load, hide it and show placeholder
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleButtonClick();
                }}
                disabled={disabled || isProcessing}
              >
                Change
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemovePhoto();
                }}
                disabled={disabled || isProcessing}
                className="text-danger-hover hover:text-danger-hover hover:bg-danger/5 dark:hover:bg-danger-hover/20"
              >
                Remove
              </Button>
            </div>
          </div>
        ) : (
          /* Upload Placeholder */
          <div className="flex flex-col items-center gap-3 text-center">
            {isProcessing ? (
              <>
                <div className="w-12 h-12 rounded-full border-4 border-brand-primary/30 border-t-brand-primary animate-spin" />
                <p className="text-sm text-muted">Processing image...</p>
              </>
            ) : (
              <>
                <div className={`w-16 h-16 flex items-center justify-center ${shapeClass} bg-gray-100 dark:bg-gray-700`}>
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Drop an image or click to upload
                  </p>
                  <p className="text-xs text-muted mt-1">
                    JPEG, PNG, WebP • Max {MAX_PHOTO_SIZE_KB}KB
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-2 p-3 text-sm text-danger-hover dark:text-danger bg-danger/5 dark:bg-danger-hover/20 rounded-lg border border-danger/20 dark:border-danger-hover">
          <svg
            className="w-5 h-5 flex-shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {/* Privacy Notice */}
      <p className="text-xs text-muted flex items-start gap-2">
        <svg
          className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>
          Your photo is encrypted with your resume data. In some regions,
          including photos may not be recommended due to anti-discrimination laws.
        </span>
      </p>
    </div>
  );
}
