import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { BackToTop } from "@/components/back-to-top"

const inter = Inter({ subsets: ["latin"] })

// Base path for GitHub Pages deployment
const basePath = process.env.NODE_ENV === 'production' ? '/portfolio' : ''

export const metadata = {
  title: "Chukka Vinay Kumar - Full Stack Web Developer",
  description:
    "Full Stack Web Developer building modern web applications across cybersecurity, healthcare, and civic-tech using React.js/Next.js, FastAPI, Node.js, and modern web technologies. Based in Chittoor, Andhra Pradesh, India.",
  keywords: [
    "Full Stack Web Developer",
    "React Developer",
    "Next.js Developer",
    "Python Developer",
    "FastAPI",
    "Node.js",
    "Phishing Detection",
    "Hackathon Developer",
    "Andhra Pradesh India",
  ],
  authors: [{ name: "Chukka Vinay Kumar" }],
  creator: "Chukka Vinay Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vinay1-web.github.io/portfolio",
    title: "Chukka Vinay Kumar | Full Stack Web Developer",
    description:
      "Building modern web applications with React.js/Next.js, FastAPI, Node.js, and scalable backend technologies.",
    siteName: "Chukka Vinay Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chukka Vinay Kumar | Full Stack Web Developer",
    description:
      "Building modern web applications with React.js/Next.js, FastAPI, Node.js, and scalable backend technologies.",
  },
  icons: {
    icon: [
      // Next.js automatically serves favicon.ico from app directory
      // For GitHub Pages with basePath, we need to reference it correctly
      { url: `${basePath}/favicon.ico`, sizes: "any" },
      { url: `${basePath}/pfp-icon.ico`, sizes: "any", type: "image/x-icon" },
    ],
    apple: `${basePath}/pfp-icon.ico`,
    shortcut: `${basePath}/favicon.ico`,
  },
  manifest: `${basePath}/site.webmanifest`,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <SiteHeader />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}