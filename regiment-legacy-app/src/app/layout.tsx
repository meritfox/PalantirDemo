import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Regiment Legacy Archive | Digital Heritage Platform",
  description: "Preserving Our Legacy Since 1982 — A Digital Archive of regiment milestones, victories, postings, and gallantry awards.",
  manifest: "/manifest.json",
  keywords: ["regiment", "army", "legacy", "archive", "military", "heritage"],
  authors: [{ name: "Regiment Legacy Command" }],
};

export const viewport: Viewport = {
  themeColor: "#0a0e17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-tactical-900 text-slate-200`}
      >
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-0 md:ml-64 min-h-screen tactical-grid">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
