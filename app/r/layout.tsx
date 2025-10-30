import { EncryptionProvider } from '@/lib/crypto/encryption-context';

export default function PublicResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <EncryptionProvider>{children}</EncryptionProvider>;
}

