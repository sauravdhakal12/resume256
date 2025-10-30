import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Resume Management System - Create, Manage & Share Professional Resumes",
  description: "Create and manage multiple versions of your resume with secure private links. Choose from 7 professional themes, export to PDF, and share instantly. Free forever.",
  keywords: ["resume", "CV", "resume builder", "resume management", "PDF export", "professional resume", "resume templates"],
  authors: [{ name: "Resume System" }],
  openGraph: {
    title: "Resume Management System",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
