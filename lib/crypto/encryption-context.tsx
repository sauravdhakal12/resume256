'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getEncryptionKey, hasEncryptionKey } from './key-manager';

interface EncryptionContextType {
  encryptionKey: CryptoKey | null;
  isLoading: boolean;
  hasKey: boolean;
  setEncryptionKey: (key: CryptoKey | null) => void;
  refreshKeyStatus: () => Promise<void>;
}

const EncryptionContext = createContext<EncryptionContextType | undefined>(undefined);

export function EncryptionProvider({ children }: { children: ReactNode }) {
  const [encryptionKey, setEncryptionKey] = useState<CryptoKey | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasKey, setHasKey] = useState(false);

  const refreshKeyStatus = async () => {
    setIsLoading(true);
    try {
      const keyExists = await hasEncryptionKey();
      setHasKey(keyExists);
      
      if (keyExists) {
        const key = await getEncryptionKey();
        setEncryptionKey(key);
      } else {
        setEncryptionKey(null);
      }
    } catch (error) {
      console.error('Failed to check encryption key:', error);
      setHasKey(false);
      setEncryptionKey(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshKeyStatus();
  }, []);

  return (
    <EncryptionContext.Provider
      value={{
        encryptionKey,
        isLoading,
        hasKey,
        setEncryptionKey,
        refreshKeyStatus,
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

