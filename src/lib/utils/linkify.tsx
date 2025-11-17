import React from 'react';
import { normalizeUrl } from './format-url';

/**
 * URL detection regex pattern
 * Matches common URL formats including:
 * - http://example.com
 * - https://example.com
 * - www.example.com
 * - example.com/path
 * - subdomain.example.com
 */
const URL_REGEX = /(?:(?:https?:\/\/)?(?:www\.)?)?(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}(?:\/[^\s]*)?/g;

/**
 * Checks if a string is likely a URL
 * More strict validation to avoid false positives
 */
function isLikelyUrl(text: string): boolean {
  // Must contain a dot
  if (!text.includes('.')) return false;
  
  // Must have a valid TLD (at least 2 characters after the last dot)
  const parts = text.split('.');
  const tld = parts[parts.length - 1];
  if (tld.length < 2) return false;
  
  // Should not end with common punctuation
  const lastChar = text[text.length - 1];
  if ([',', ';', ':', ')', ']', '}'].includes(lastChar)) return false;
  
  // Must start with http://, https://, www., or domain name
  if (text.startsWith('http://') || text.startsWith('https://') || text.startsWith('www.')) {
    return true;
  }
  
  // For plain domains, check if it has a recognizable TLD
  const commonTlds = ['com', 'org', 'net', 'edu', 'gov', 'io', 'co', 'ai', 'app', 'dev'];
  return commonTlds.includes(tld.toLowerCase());
}

/**
 * Renders text with clickable links
 * Detects URLs in plain text and converts them to anchor tags
 * 
 * @param text - The plain text that may contain URLs
 * @param className - Optional className for the link elements
 * @returns React nodes with links rendered as anchor tags
 * 
 * @example
 * renderTextWithLinks("Check out https://example.com for more info")
 * // Returns: Check out <a href="https://example.com">example.com</a> for more info
 */
export function renderTextWithLinks(
  text: string,
  className?: string
): React.ReactNode {
  if (!text) return null;

  const matches = text.matchAll(URL_REGEX);
  const urls: Array<{ url: string; start: number; end: number }> = [];

  // Collect all valid URL matches
  for (const match of matches) {
    const url = match[0];
    if (isLikelyUrl(url)) {
      urls.push({
        url,
        start: match.index!,
        end: match.index! + url.length,
      });
    }
  }

  // If no URLs found, return plain text
  if (urls.length === 0) {
    return text;
  }

  // Build array of text segments and link elements
  const elements: React.ReactNode[] = [];
  let lastIndex = 0;

  urls.forEach((urlMatch, idx) => {
    // Add text before the URL
    if (urlMatch.start > lastIndex) {
      elements.push(text.substring(lastIndex, urlMatch.start));
    }

    // Add the URL as a link
    const href = normalizeUrl(urlMatch.url);
    const displayText = urlMatch.url.replace(/^https?:\/\//, '').replace(/^www\./, '');
    
    elements.push(
      <a
        key={`link-${idx}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className || 'underline hover:opacity-80 transition-opacity'}
        style={{ 
          color: 'inherit',
          textDecoration: 'underline',
          textDecorationStyle: 'dotted',
          textUnderlineOffset: '2px'
        }}
      >
        {displayText}
      </a>
    );

    lastIndex = urlMatch.end;
  });

  // Add remaining text after the last URL
  if (lastIndex < text.length) {
    elements.push(text.substring(lastIndex));
  }

  return <>{elements}</>;
}
