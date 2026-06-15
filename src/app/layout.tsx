import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Spase Tech — Beyond the Horizon",
  description: "We build the infrastructure for tomorrow's digital universe. Cloud, AI, and space-grade technology.",
  openGraph: {
    title: "Spase Tech",
    description: "Beyond the Horizon",
    url: "https://spase.tech",
    siteName: "Spase Tech",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased stars-bg`}>
        {children}
      </body>
    </html>
  );
}