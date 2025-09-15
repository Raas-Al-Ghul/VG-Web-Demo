import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Dolat Digital Agency - Creative Web Solutions",
  description: "We create stunning websites, digital experiences, and innovative solutions that drive business growth. Expert web development, design, and digital marketing services.",
  keywords: "digital agency, web development, web design, digital marketing, creative solutions",
  authors: [{ name: "Dolat Digital Agency" }],
  openGraph: {
    title: "Dolat Digital Agency - Creative Web Solutions",
    description: "We create stunning websites, digital experiences, and innovative solutions that drive business growth.",
    type: "website",
  },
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
