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
  title: "Raimondas — FinTech full-stack engineer",
  description:
    "I ship production FinTech solo — neobanks, gambling platforms, AI integration. Available for remote contracts, EU timezone.",
  openGraph: {
    title: "Raimondas — FinTech full-stack engineer",
    description:
      "I ship production FinTech solo. Available for remote contracts.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raimondas — FinTech full-stack engineer",
    description: "I ship production FinTech solo.",
  },
  robots: { index: true, follow: true },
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
    >
      <body className="min-h-full flex flex-col bg-[#0a0e1a] text-slate-100 font-sans">
        {children}
      </body>
    </html>
  );
}
