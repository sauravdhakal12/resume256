'use client';

import { useEffect, useState, useRef } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  scrambleSpeed?: number; // milliseconds between character changes
  encryptSpeed?: number; // milliseconds between encrypting each character
  decryptSpeed?: number; // milliseconds between decrypting each character
  encryptedPause?: number; // how long to stay fully encrypted (ms)
  decryptedPause?: number; // how long to stay fully decrypted (ms)
  loop?: boolean; // whether to continuously loop the animation
}

export default function ScrambleText({
  text,
  className = '',
  scrambleSpeed = 50,
  encryptSpeed = 80,
  decryptSpeed = 80,
  encryptedPause = 800,
  decryptedPause = 2500,
  loop = false,
}: ScrambleTextProps) {
  // Start with scrambled text for immediate visual impact
  const [displayText, setDisplayText] = useState(() => {
    const scrambleChars = '0123456789ABCDEF0123456789abcdef0123456789!@#$%^&*';
    return text.split('').map(() => scrambleChars[Math.floor(Math.random() * scrambleChars.length)]).join('');
  });
  const [phase, setPhase] = useState<'encrypting' | 'encrypted' | 'decrypting' | 'decrypted'>('encrypted');
  const animationRef = useRef<NodeJS.Timeout | null>(null);
  const phaseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Characters to use for scrambling - heavily weighted towards hex for authenticity
  // AES-256 output is hexadecimal, so we use mostly hex chars with some visual noise
  const scrambleChars = '0123456789ABCDEF0123456789abcdef0123456789!@#$%^&*';

  const getRandomChar = () => {
    return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
  };

  // Add slight randomness to timing for organic feel
  const getRandomDelay = (baseDelay: number, variance: number = 0.3) => {
    const min = baseDelay * (1 - variance);
    const max = baseDelay * (1 + variance);
    return Math.random() * (max - min) + min;
  };

  const startAnimation = (startEncrypted: boolean = false) => {
    let encryptedCount = 0;
    let iteration = 0;
    let currentPhase: 'encrypting' | 'encrypted-pause' | 'decrypting' | 'decrypted-pause';

    // Define animate function first so it's accessible
    const animate: () => void = () => {
      if (currentPhase === 'encrypting') {
        setPhase('encrypting');
        // Encrypt character by character from left to right
        setDisplayText(() => {
          return text
            .split('')
            .map((char, index) => {
              // If this character has been encrypted, show random
              if (index < encryptedCount) {
                return getRandomChar();
              }
              // If this is the character being encrypted, show random
              if (index === encryptedCount && iteration % Math.ceil(encryptSpeed / scrambleSpeed) === 0) {
                return getRandomChar();
              }
              // Otherwise show original character
              return text[index];
            })
            .join('');
        });

        iteration++;

        // Check if we should encrypt the next character
        if (iteration % Math.ceil(encryptSpeed / scrambleSpeed) === 0) {
          encryptedCount++;
        }

        // Continue encrypting until all characters are encrypted
        if (encryptedCount <= text.length) {
          // Add random variance to make it feel more organic
          animationRef.current = setTimeout(animate, getRandomDelay(scrambleSpeed, 0.4));
        } else {
          // Move to encrypted pause phase - keep scrambling!
          currentPhase = 'encrypted-pause';
          setPhase('encrypted');
          const startTime = Date.now();

          const scrambleWhileEncrypted = () => {
            // Keep all characters scrambling during encrypted pause
            setDisplayText(() => {
              return text.split('').map(() => getRandomChar()).join('');
            });

            // Check if pause duration has elapsed
            if (Date.now() - startTime < encryptedPause) {
              // Add variance to scrambling speed for more organic feel
              animationRef.current = setTimeout(scrambleWhileEncrypted, getRandomDelay(scrambleSpeed, 0.5));
            } else {
              // Move to decrypting phase
              currentPhase = 'decrypting';
              encryptedCount = 0;
              iteration = 0;
              animate();
            }
          };

          scrambleWhileEncrypted();
        }
      } else if (currentPhase === 'decrypting') {
        setPhase('decrypting');
        // Decrypt character by character from left to right
        setDisplayText(() => {
          return text
            .split('')
            .map((char, index) => {
              // If this character has been decrypted, show original
              if (index < encryptedCount) {
                return text[index];
              }
              // If this is the character being decrypted, show original
              if (index === encryptedCount && iteration % Math.ceil(decryptSpeed / scrambleSpeed) === 0) {
                return text[index];
              }
              // Otherwise show random character
              return getRandomChar();
            })
            .join('');
        });

        iteration++;

        // Check if we should decrypt the next character
        if (iteration % Math.ceil(decryptSpeed / scrambleSpeed) === 0) {
          encryptedCount++;
        }

        // Continue decrypting until all characters are decrypted
        if (encryptedCount <= text.length) {
          // Add random variance to decryption timing
          animationRef.current = setTimeout(animate, getRandomDelay(scrambleSpeed, 0.4));
        } else {
          // Move to decrypted pause phase
          currentPhase = 'decrypted-pause';
          setPhase('decrypted');
          if (loop) {
            phaseTimeoutRef.current = setTimeout(() => {
              startAnimation();
            }, decryptedPause);
          }
        }
      }
    };

    // If starting encrypted (on mount), begin with encrypted pause then decrypt
    if (startEncrypted) {
      currentPhase = 'encrypted-pause';
      setPhase('encrypted');

      const startTime = Date.now();

      const initialScramble = () => {
        // Keep scrambling while in initial encrypted state
        setDisplayText(() => {
          return text.split('').map(() => getRandomChar()).join('');
        });

        // After a brief pause, start decrypting
        if (Date.now() - startTime < 800) { // Brief initial pause
          animationRef.current = setTimeout(initialScramble, getRandomDelay(scrambleSpeed, 0.5));
        } else {
          // Move to decrypting phase
          currentPhase = 'decrypting';
          encryptedCount = 0;
          iteration = 0;
          animate();
        }
      };

      initialScramble();
      return;
    }

    // Normal flow: start with encrypting
    currentPhase = 'encrypting';
    animate();
  };

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Just show the final text without animation
      setDisplayText(text);
      setPhase('decrypted');
      return;
    }

    // Start the animation with encrypted state (already showing scrambled text)
    startAnimation(true);

    // Cleanup
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
      if (phaseTimeoutRef.current) {
        clearTimeout(phaseTimeoutRef.current);
      }
    };
  }, []); // Only run once on mount

  // Add subtle visual feedback based on phase
  const getPhaseStyles = () => {
    switch (phase) {
      case 'encrypted':
        return 'opacity-90'; // Slightly dimmed when fully encrypted
      case 'encrypting':
      case 'decrypting':
        return 'opacity-95'; // Slightly dimmed during transition
      case 'decrypted':
      default:
        return 'opacity-100'; // Full opacity when readable
    }
  };

  return (
    <span
      className={`${className} ${getPhaseStyles()} transition-opacity duration-300`}
      aria-label={text}
      suppressHydrationWarning
    >
      {displayText}
    </span>
  );
}

