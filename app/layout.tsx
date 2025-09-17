import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rayburn Digital - Business Automation & Digital Transformation",
  description: "Empowering businesses through intelligent automation and digital transformation solutions. Expert consulting for process optimization and workflow automation.",
  keywords: "business automation, digital transformation, process optimization, workflow solutions, system integration",
  authors: [{ name: "Rayburn Digital" }],
  creator: "Rayburn Digital",
  publisher: "Rayburn Digital",
  robots: "index, follow",
  openGraph: {
    title: "Rayburn Digital - Business Automation & Digital Transformation",
    description: "Empowering businesses through intelligent automation and digital transformation solutions.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
