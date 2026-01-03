# Resume256

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.1+-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2+-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Security: AES-256-GCM](https://img.shields.io/badge/Security-AES--256--GCM-4F46E5)](https://github.com/hdcodedev/resume256#privacy--security)

<p align="center">
  <img width="1024" alt="Resume256 preview" src="https://github.com/user-attachments/assets/0286842b-f25f-4723-aff2-30cce31ecc48" />
</p>


Resume256 is a fully functional resume builder and sharing system designed with privacy as a primary constraint.

Resume content is encrypted in the browser before it is stored. The server persists encrypted data and metadata, but does not require routine access to raw resume content.

The project is designed to be self-hosted, auditable, and adaptable, without relying on opaque third-party resume platforms.

---

## Motivation: Privacy by Design

Resumes routinely contain sensitive personal and career-related information. In many online resume builders, this data is uploaded and stored in raw form, placing long-term trust in a service operator and its infrastructure.

Resume256 exists to make a different default viable:

- Resume content is encrypted client-side before storage
- The backend stores ciphertext rather than readable resume data
- Sharing and PDF export are implemented without turning the server into a permanent raw data processor

Privacy is treated as a system-level design constraint, not as an optional feature.

---

## Features

### Core Functionality
- Full resume builder (create, edit, delete)
- Resume versioning
- Template-based rendering (20+ templates)
- Real-time preview and layout customization
- Automated WCAG color contrast validation for template themes
- Profile photo upload with drag-and-drop support

### Privacy & Security
- Client-side encryption using Web Crypto (AES-256-GCM)
- Web Worker-based cryptography for non-blocking operations
- Zero-knowledge-style storage of resume content
- Key derivation using PBKDF2
- Local encryption key management interface

### Sharing & Export
- Public share links with controlled access
- PDF export pipeline using Puppeteer

### User Experience
- Structured editing with section reordering
- Sortable experience, education, and project sections
- Typography customization via Google Fonts
- Template previews with demo data
- Progress indicators during resume creation
- Built-in user feedback system

### Infrastructure
- Self-hostable Next.js (App Router) architecture
- Rate-limited public endpoints
- PostgreSQL-backed persistence
- Authentication via Stack Auth
- Email notifications via Resend
- Optional analytics integration
- Alpha access and waitlist support

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
