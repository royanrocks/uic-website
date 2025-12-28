import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Utrecht IT Consulting - Leading IT Excellence & AI Solutions",
  description: "Unlock your business's potential with cutting-edge IT solutions, strategic consulting, and AskDiana AI-powered insights. Transform your operations with UIC.",
  keywords: "IT consulting, AI solutions, business automation, data integration, AskDiana, enterprise solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
