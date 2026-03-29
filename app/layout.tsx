import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const appFont = DM_Sans({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "a free UIUX design tool for everyone",
  description: "a free UIUX design tool for everyone", 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={appFont.className}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
