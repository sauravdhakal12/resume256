import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { StackProvider, StackTheme } from "@stackframe/stack";
import { stackServerApp } from "@/stack";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Resume256 - Create, Manage & Share Professional Resumes",
  description: "Create and manage multiple versions of your resume with secure private links. Choose from 7 professional themes, export to PDF, and share instantly. Free forever.",
  keywords: ["resume", "CV", "resume builder", "resume management", "PDF export", "professional resume", "resume templates"],
  authors: [{ name: "Resume256" }],
  openGraph: {
    title: "Resume256",
    description: "Create, manage, and share multiple versions of your resume with private links",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preload demo avatars for faster landing page template showcase */}
        <link rel="preload" href="/demo-avatars/Michael Thompson.webp" as="image" type="image/webp" />
        <link rel="preload" href="/demo-avatars/Jessica Williams.webp" as="image" type="image/webp" />
        <link rel="preload" href="/demo-avatars/Alex Johnson.webp" as="image" type="image/webp" />
        <link rel="preload" href="/demo-avatars/Sarah Chen.webp" as="image" type="image/webp" />
        <link rel="preload" href="/demo-avatars/Maya Rodriguez.webp" as="image" type="image/webp" />
        <link rel="preload" href="/demo-avatars/David Park.webp" as="image" type="image/webp" />
      </head>
      <body
        className={`${inter.variable} antialiased`}
      >
        <StackProvider app={stackServerApp}>
          <StackTheme>{children}</StackTheme>
        </StackProvider>
        <Analytics />
      </body>
    </html>
  );
}
