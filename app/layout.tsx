import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import RunnerCharacter from "@/components/RunnerCharacter";
import Preloader from "@/components/Preloader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Rendy Bresman S | Developer",
    template: "%s | Rendy Bresman S",
  },
  description:
    "Portfolio of Rendy Bresman S, a developer focused on building fast, easy-to-use web products.",
  openGraph: {
    title: "Rendy Bresman S | Developer",
    description: "Developer portfolio: projects, case studies, and contact.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <Preloader />
          <Navbar />
          {children}
          <RunnerCharacter />
        </ThemeProvider>
      </body>
    </html>
  );
}