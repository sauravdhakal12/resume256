'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  hasMasterKeySecurely,
  getMasterKeySecurely,
} from './key-storage';
import { deriveDeviceWrappingSecret } from './key-derivation';
import { prewarmWorker } from './workers/pbkdf2-manager';
import { prewarmDecryptionWorker } from './workers/decryption-manager';

interface EncryptionContextType {
  encryptionKey: CryptoKey | null;
  isLoading: boolean;
  hasKey: boolean;
  setEncryptionKey: (key: CryptoKey | null) => void;
  refreshKeyStatus: () => Promise<void>;
  userPassword: string | null;
  userId: string | null;
}

const EncryptionContext = createContext<EncryptionContextType | undefined>(undefined);

interface EncryptionProviderProps {
  children: ReactNode;
  userId?: string | null;
}

export function EncryptionProvider({ children, userId }: EncryptionProviderProps) {
  const [encryptionKey, setEncryptionKey] = useState<CryptoKey | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasKey, setHasKey] = useState(false);
  const [userPassword, setUserPassword] = useState<string | null>(null);

  const refreshKeyStatus = useCallback(async () => {
    setIsLoading(true);
    try {
      if (!userId) {
        // No user available - clear state
        setEncryptionKey(null);
        setUserPassword(null);
        setHasKey(false);
        setIsLoading(false);
        return;
      }

      // Check if secure key exists for this user
      const keyExists = await hasMasterKeySecurely(userId);

      if (keyExists) {
        // Derive password from user ID + device UUID
        const password = deriveDeviceWrappingSecret(userId);
        setUserPassword(password);

        // Try to retrieve and unwrap the key
        const key = await getMasterKeySecurely(password, userId);

        if (key) {
          // Successfully retrieved and unwrapped the key
          setEncryptionKey(key);
          setHasKey(true);
        } else {
          // Key exists in storage but couldn't be unwrapped (wrong password or corrupted)
          setEncryptionKey(null);
          setHasKey(false);
        }
      } else {
        // No key in storage for this user
        setEncryptionKey(null);
        setUserPassword(null);
        setHasKey(false);
      }
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Failed to refresh encryption key status:', error);
      }
      setHasKey(false);
      setEncryptionKey(null);
      setUserPassword(null);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    // Pre-warm both workers on mount for better performance
    prewarmWorker(); // PBKDF2 worker for key derivation
    prewarmDecryptionWorker(); // Decryption worker for resume titles

    // Only refresh when user is available
    if (userId) {
      refreshKeyStatus();
    } else {
      // No user available - set loading to false
      setIsLoading(false);
    }
  }, [userId, refreshKeyStatus]);

  return (
    <EncryptionContext.Provider
      value={{
        encryptionKey,
        isLoading,
        hasKey,
        setEncryptionKey,
        refreshKeyStatus,
        userPassword,
        userId: userId ?? null,
      }}
    >
      {children}
    </EncryptionContext.Provider>
  );
}

export function useEncryption() {
  const context = useContext(EncryptionContext);
  if (context === undefined) {
    throw new Error('useEncryption must be used within an EncryptionProvider');
  }
  return context;
}

