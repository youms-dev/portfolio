import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Youms | Full-Stack Developer",
  description: "Explore the portfolio of Youms, a full-stack developer passionate about building modern, scalable, and user-focused web and mobile applications. Discover selected projects, technical expertise, and professional experience.",
  icons: "/public/img/logo.png",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="w-dw min-h-dvh flex flex-col bg-primary">
        {children}
      </body>
    </html>
  );
}
