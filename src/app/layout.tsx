import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roadly — Road Construction & Paving",
  description: "Highway construction, resurfacing, and civil engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen overflow-x-clip bg-white text-[#0B192C] antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}