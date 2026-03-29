import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Avalon | Your AI Copilot for Real Estate Growth",
  description: "Avalon automates lead management, client communication, and market analysis — so agents can focus on closing deals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} bg-slate-50 h-full antialiased`}>
      <body className={`font-sans bg-slate-50 text-slate-900 min-h-screen flex flex-col m-0 p-0 overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
