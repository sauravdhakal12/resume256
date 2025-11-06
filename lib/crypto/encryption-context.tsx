'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useSession } from 'next-auth/react';
import {
  hasMasterKeySecurely,
  getMasterKeySecurely,
  deriveUserPassword
} from './secure-key-storage';

interface EncryptionContextType {
  encryptionKey: CryptoKey | null;
  isLoading: boolean;
  hasKey: boolean;
  setEncryptionKey: (key: CryptoKey | null) => void;
  refreshKeyStatus: () => Promise<void>;
  userPassword: string | null;
}

const EncryptionContext = createContext<EncryptionContextType | undefined>(undefined);

export function EncryptionProvider({ children }: { children: ReactNode }) {
  const { data: session, status: sessionStatus } = useSession();
  const [encryptionKey, setEncryptionKey] = useState<CryptoKey | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasKey, setHasKey] = useState(false);
  const [userPassword, setUserPassword] = useState<string | null>(null);

  const refreshKeyStatus = async () => {
    setIsLoading(true);
    try {
      // Check if secure key exists
      const keyExists = await hasMasterKeySecurely();
      console.log('[EncryptionContext] Key exists in storage:', keyExists);

      if (keyExists && session?.user?.id) {
        // Derive password from GitHub user ID + device UUID
        const password = await deriveUserPassword(session.user.id);
        console.log('[EncryptionContext] Derived password for user:', session.user.id);
        setUserPassword(password);

        // Try to retrieve and unwrap the key
        const key = await getMasterKeySecurely(password);
        console.log('[EncryptionContext] Key retrieved successfully:', !!key);

        if (key) {
          // Successfully retrieved and unwrapped the key
          setEncryptionKey(key);
          setHasKey(true);
        } else {
          // Key exists in storage but couldn't be unwrapped (wrong password or corrupted)
          console.error('[EncryptionContext] Key exists but could not be unwrapped');
          setEncryptionKey(null);
          setHasKey(false);
        }
      } else {
        console.log('[EncryptionContext] No key in storage or no session');
        setEncryptionKey(null);
        setUserPassword(null);
        setHasKey(false);
      }
    } catch (error) {
      console.error('[EncryptionContext] Failed to check encryption key:', error);
      setHasKey(false);
      setEncryptionKey(null);
      setUserPassword(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Wait for session to finish loading before checking for keys
    if (sessionStatus === 'loading') {
      // Keep isLoading true while session is loading
      return;
    }

    // Only refresh when session is available
    if (session?.user?.id) {
      refreshKeyStatus();
    } else {
      // No session available and not loading - set loading to false
      setIsLoading(false);
    }
  }, [session?.user?.id, sessionStatus]);

  return (
    <EncryptionContext.Provider
      value={{
        encryptionKey,
        isLoading,
        hasKey,
        setEncryptionKey,
        refreshKeyStatus,
        userPassword,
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

