import { LanguageProvider } from "@/hooks/use-language";
import { formatString } from "@/utils/tools";
import type { Metadata } from "next";
import { Inter, Lobster_Two } from "next/font/google";
import LocalFonts from "next/font/local";
import "./globals.css";
import clsx from "clsx";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = LocalFonts({
  src: "../public/fonts/SpaceGrotesk-Regular.ttf",
});

const lobsterTwo = Lobster_Two({
  weight: ["400", "700"],
  variable: "--font-lobster-two",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "")} | Full-Stack Developer`,
  description: "Explore the portfolio of Youms, a full-stack developer passionate about building modern, scalable, and user-focused web and mobile applications. Discover selected projects, technical expertise, and professional experience.",
  icons: "/img/logo.png",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={clsx(
        "group/html",
        `${inter.variable} ${lobsterTwo.variable} h-full antialiased`,
      )}
    >
      <body className="w-dw min-h-dvh flex flex-col bg-primary overflow-x-hidden text-text-secondary font-inter *:selection:text-white *:selection:bg-selection">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
