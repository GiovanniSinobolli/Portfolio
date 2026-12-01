import type { Metadata } from "next";
import { Sansation } from "next/font/google";
import "./globals.css";

const mainFont = Sansation({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-main',
});

export const metadata: Metadata = {
  title: "Giovanni Sinobolli - Portfolio",
  description: "Giovanni's Portfolio Website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mainFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
