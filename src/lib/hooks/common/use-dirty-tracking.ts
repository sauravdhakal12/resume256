import { useEffect } from 'react';

interface UseDirtyTrackingOptions {
  isDirty: boolean;
  message?: string;
}

/**
 * Hook for tracking unsaved changes and warning users before leaving
 * Adds beforeunload event listener to prevent accidental data loss
 */
export function useDirtyTracking({ isDirty, message }: UseDirtyTrackingOptions) {
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = message || '';
      }
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty, message]);
}

