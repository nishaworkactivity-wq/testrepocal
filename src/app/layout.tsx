import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Aura | Smart AI Calculator",
  description: "Next-generation natural language calculator powered by Google Gemini AI. Solve complex math, split bills, and visualize data in plain English.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} font-sans h-full antialiased`}>
      <body className="min-h-full flex flex-col selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}
