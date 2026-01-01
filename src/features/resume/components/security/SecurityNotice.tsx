/**
 * Security Notice Component
 * Displays important security information about encryption key storage
 */

import { AlertTriangle, Lock, Shield, Info } from 'lucide-react';

export function SecurityNotice() {
  return (
    <div className="bg-warning-bg border-l-4 border-warning p-6 rounded-r-lg shadow-sm">
      <div className="flex items-start">
        <AlertTriangle className="h-6 w-6 text-warning mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground mb-2">
            🔐 Encryption Key Security Notice
          </h3>
          <p className="text-foreground text-sm mb-4">
            Your encryption key is stored in your browser{"'"}s IndexedDB. While this provides
            zero-knowledge security (the server never sees your key), you must protect your
            device to keep your data secure.
          </p>

          <div className="space-y-3">
            <div className="flex items-start">
              <Lock className="h-5 w-5 text-warning-hover mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <h4 className="font-normal text-warning-hover text-sm">Device Security</h4>
                <ul className="text-warning-hover text-sm mt-1 space-y-1 list-disc list-inside ml-2">
                  <li>Always lock your device when not in use</li>
                  <li>Use a strong device password or PIN</li>
                  <li>Enable full-disk encryption on your device</li>
                  <li>Keep your operating system and browser updated</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start">
              <Shield className="h-5 w-5 text-warning-hover mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <h4 className="font-normal text-warning-hover text-sm">Key Management</h4>
                <ul className="text-warning-hover text-sm mt-1 space-y-1 list-disc list-inside ml-2">
                  <li>Export and securely backup your encryption key</li>
                  <li>Store backups in a password manager or encrypted storage</li>
                  <li>Never share your encryption key via email or messaging</li>
                  <li>Clear browser data when using shared or public devices</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start">
              <Info className="h-5 w-5 text-warning-hover mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <h4 className="font-normal text-warning-hover text-sm">Important Notes</h4>
                <ul className="text-warning-hover text-sm mt-1 space-y-1 list-disc list-inside ml-2">
                  <li>If you lose your encryption key, your data cannot be recovered</li>
                  <li>Browser extensions can potentially access IndexedDB</li>
                  <li>Malware on your device can steal keys from IndexedDB</li>
                  <li>The system will auto-lock after 15 minutes of inactivity</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-warning/10 rounded border border-warning/30">
            <p className="text-warning-hover text-xs font-normal">
              💡 <strong>Best Practice:</strong> For maximum security, use this application on a
              personal device with full-disk encryption enabled, and regularly backup your
              encryption key to a secure password manager.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompactSecurityNotice() {
  return (
    <div className="bg-info-bg border border-info p-4 rounded-lg">
      <div className="flex items-start">
        <Info className="h-5 w-5 text-info mt-0.5 mr-2 flex-shrink-0" />
        <div className="flex-1">
          <h4 className="text-sm font-bold text-foreground mb-1">
            Zero-Knowledge Encryption
          </h4>
          <p className="text-foreground text-xs">
            Your encryption key is stored locally in your browser. The server never sees your
            key or plaintext data. Always lock your device and backup your key securely.
          </p>
        </div>
      </div>
    </div>
  );
}

