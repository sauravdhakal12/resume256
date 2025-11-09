import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { StackProvider, StackTheme } from "@stackframe/stack";
import { stackServerApp } from "@/src/stack";
import { Analytics } from "@vercel/analytics/next";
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StackProvider app={stackServerApp}>
          <StackTheme>{children}</StackTheme>
        </StackProvider>
        <Analytics />
      </body>
    </html>
  );
}
