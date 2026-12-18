import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — ${portfolioData.personal.role}`,
  description: portfolioData.personal.tagline,
  keywords: [
    "Ankit Sharma",
    "Full-Stack Developer",
    "Flutter Developer",
    "Next.js",
    "React.js",
    "Dart",
    "Supabase",
    "MySQL",
    "Jaipur",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-cyan-400/25 selection:text-cyan-300">
        {children}
      </body>
    </html>
  );
}
