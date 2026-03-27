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
  title: "AI Chat Assistant | Your Intelligent Companion",
  description: "Experience the future of conversation with our advanced AI assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark h-full antialiased"
    >
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans min-h-full flex flex-col bg-[#0a0a0b] text-white selection:bg-purple-500/30 antialiased`}>
        {children}
      </body>
    </html>
  );
}
