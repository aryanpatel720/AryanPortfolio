import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "sonner";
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
  metadataBase: new URL("https://aryanpatel.web.app"),
  title: {
    default: "Aryan Patel | Business Solutions Partner & Senior Developer",
    template: "%s | Aryan Patel"
  },
  description: "Professional Flutter Developer, Full-Stack Engineer, and AI Integration Partner. Engineering digital systems and software architectures designed for high business growth and scalability.",
  keywords: [
    "Aryan Patel Portfolio",
    "Flutter Developer",
    "Full-Stack Engineer",
    "AI Architect",
    "Business Solutions Partner",
    "iOS Developer",
    "Android Developer",
    "Next.js Specialist"
  ],
  authors: [{ name: "Aryan Patel" }],
  creator: "Aryan Patel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aryanpatel.web.app",
    title: "Aryan Patel | Business Solutions Partner & Senior Developer",
    description: "Professional Flutter Developer, Full-Stack Engineer, and AI Integration Partner. Engineering digital systems and software architectures designed for high business growth and scalability.",
    siteName: "Aryan Patel Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aryan Patel Portfolio Cover",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Patel | Business Solutions Partner & Senior Developer",
    description: "Professional Flutter Developer, Full-Stack Engineer, and AI Integration Partner. Engineering digital systems and software architectures designed for high business growth and scalability.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" theme="system" closeButton richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
