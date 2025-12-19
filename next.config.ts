import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exclude Puppeteer packages from Next.js bundling for serverless environments
  serverExternalPackages: ['@sparticuz/chromium', 'puppeteer-core'],

  // Include Chromium binary files in serverless function deployment
  outputFileTracingIncludes: {
    '/api/public/demo/pdf': [
      './node_modules/@sparticuz/chromium/bin/**/*',
    ],
    '/api/public/resume/[token]/pdf': [
      './node_modules/@sparticuz/chromium/bin/**/*',
    ],
  },

  async headers() {
    return [
      {
        // Apply security headers to all routes
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'", // Next.js requires unsafe-inline for dev
              "style-src 'self' 'unsafe-inline'", // Tailwind requires unsafe-inline
              "img-src 'self' data: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://vercel.live https://api.stack-auth.com https://app.stack-auth.com https://1.1.1.1", // Vercel Live + Stack Auth API
              "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.loom.com", // Allow same-origin iframes and video platforms
              "frame-ancestors 'self'", // Allow embedding in same-origin iframes
              "base-uri 'self'",
              "form-action 'self'",
              "object-src 'none'",
              "upgrade-insecure-requests",
            ].join('; '),
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN', // Allow same-origin iframes (for preview)
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff', // Prevent MIME type sniffing
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin', // Control referrer information
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()', // Disable unnecessary browser features
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block', // Enable XSS protection (legacy browsers)
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains', // Force HTTPS
          },
        ],
      },
    ];
  },
};

export default nextConfig;
