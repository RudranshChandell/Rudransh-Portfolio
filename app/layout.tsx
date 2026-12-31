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
  metadataBase: new URL("https://rudransh-portfolio-one.vercel.app"),
  title: "Rudransh Chandel | Backend & Distributed Systems Engineer",
  description:
    "Portfolio of Rudransh Chandel — Java/Spring Boot, Python/FastAPI, Apache Kafka, PostgreSQL, Redis, and Applied AI Security engineering.",
  openGraph: {
    title: "Rudransh Chandel | Backend & Distributed Systems Engineer",
    description:
      "Portfolio of Rudransh Chandel — Java/Spring Boot, Python/FastAPI, Apache Kafka, PostgreSQL, Redis, and Applied AI Security engineering.",
    url: "https://rudransh-portfolio-one.vercel.app",
    siteName: "Rudransh Chandel",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#05080f] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200`}
      >
        {children}
      </body>
    </html>
  );
}
