import type { Metadata } from "next";
import { Fredoka, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
});

const fredokaMono = Fredoka({
  variable: "--font-fredoka",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Pop - Hack Club",
  description:
    "Build a pop culture project, Get Funko Pops and Lego - Pop - Hack Club",
  icons: "/pop-logo.svg",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fredokaMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
