import { LanguageProvider } from "@/hooks/use-language";
import { ToastProvider } from "@/hooks/use-toast";
import { formatString } from "@/utils/tools";
import clsx from "clsx";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Lobster_Two, Rye, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const lobsterTwo = Lobster_Two({
  weight: ["400", "700"],
  variable: "--font-lobster-two",
  subsets: ["latin"],
});

const rye = Rye({
  weight: ["400"],
  variable: "--font-rye",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jet-brains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "")} | Full-stack developer`,
  description: "Full-stack developer passionate about building modern, scalable, and user-focused web and mobile applications. Discover selected projects, technical expertise, and professional experience.",
  icons: "/img/logo.webp",
  keywords: [
    ...(process.env.NEXT_PUBLIC_DEVELOPER_NAME
      ? [
          formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME),
          `${formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME)} developer`,
        ]
      : []),
    "developer",
    "software developer",
    "software engineer",
    "full-stack developer",
    "frontend developer",
    "backend developer",
    "web developer",
    "mobile developer",
    "freelance developer",
    "web development",
    "mobile app development",
    "API development",
    "developer portfolio",
    "personal portfolio",
    "online portfolio",
    "portfolio website",
    "portfolio",
    "website creation",
    "web application",
    "mobile application",
    "cross-platform app",
    "Android app",
    "iOS app",
    "responsive website",
    "React",
    "Next.js",
    "React Native",
    "Expo",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "NestJS",
    "Laravel",
    "PHP",
    "Spring Boot",
    "Kotlin",
    "PostgreSQL",
    "MySQL",
    "SQLite",
    "Prisma",
    "TypeORM",
    "Supabase",
    "Git",
    "GitHub",
    "GitLab",
    "Youms",
    "youms",
    "Youms developer",
    "Youms dev",
    "Youms.dev",
    "Youms.developer",
    "Développeur",
    "Youmbi",
    "Le-duc",
    "Full-stack",
    "Full stack",
    "Front-end",
    "Front end",
    "Back-end",
    "Back end",
    "Mobile",
    "Desktop",
    "Web",
    "Dev",
    "Development",
    "Développeur",
  ],
  openGraph: {
    title: `${formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "")} | Full-stack developer`,
    images: "/img/logo.webp",
    description: "Full-stack developer passionate about building modern, scalable, and user-focused web and mobile applications. Discover selected projects, technical expertise, and professional experience.",
    type: "website",
    url: process.env.NEXT_PUBLIC_ORIGIN_ALLOWED,
    emails: process.env.NEXT_PUBLIC_DEVELOPER_EMAIL,
    phoneNumbers: String(process.env.NEXT_PUBLIC_DEVELOPER_PHONE ?? "").replaceAll(" ", ""),
    siteName: "Portfolio",
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={clsx(
        inter.variable,
        lobsterTwo.variable,
        spaceGrotesk.variable,
        rye.variable,
        jetBrainsMono.variable,
        "group/html",
        "h-full antialiased",
      )}
    >
      <body className="w-dw min-h-dvh flex flex-col bg-primary overflow-x-hidden text-text-secondary font-inter *:selection:text-white *:selection:bg-selection">
        <LanguageProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
