import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Aadil | Software Engineer",
  description: "A professional portfolio showcasing my work and experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-neutral-950 text-slate-300 selection:bg-white/20 selection:text-white overflow-x-hidden relative`}
      >
        {/* <div className="fixed inset-0 pointer-events-none z-[-1] bg-[radial-gradient(circle_500px_at_50%_200px,#1e293b,transparent)]"></div> */}
        {children}
      </body>
    </html>
  );
}
