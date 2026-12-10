import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers";
import { Navbar } from "@/components/navbar";
import ScrollProgressBar from "@/components/scroll-progress-bar";
import { CustomCursor } from "@/components/custom-cursor";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-code",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mhsenam.ir"),
  title: {
    default: "Mohsen Amini — Full-Stack Engineer | mhsenam",
    template: "%s | Mohsen Amini",
  },
  description:
    "Portfolio of Mohsen Amini, Full-Stack Engineer with 8+ years of experience building AI-powered products with React, Next.js, and TypeScript. Based in Istanbul, working remotely worldwide.",
  keywords: [
    "Mohsen Amini",
    "mhsenam",
    "Full-Stack Engineer",
    "Full Stack Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "Portfolio",
    "Artificial Intelligence",
    "AI Products",
    "MCP",
    "LLM",
    "RAG",
    "Frontend Engineer",
    "Software Engineer",
    "Remote Developer",
    "Open Source",
    "JavaScript",
    "Personal Website",
  ],
  openGraph: {
    title: "Mohsen Amini — Full-Stack Engineer | mhsenam",
    description:
      "Full-Stack Engineer with 8+ years of experience building AI-powered products with React, Next.js, and TypeScript. Based in Istanbul, working remotely worldwide.",
    url: "https://mhsenam.ir/",
    siteName: "Mohsen Amini Portfolio",
    images: [
      {
        url: "/profile-photo.png",
        width: 512,
        height: 512,
        alt: "Mohsen Amini",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mohsen Amini — Full-Stack Engineer | mhsenam",
    description:
      "Full-Stack Engineer with 8+ years of experience building AI-powered products with React, Next.js, and TypeScript.",
    site: "@mhsenam",
    creator: "@mhsenam",
    images: ["/profile-photo.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
  other: {
    "msapplication-TileColor": "#0a0a0a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">

      <body className={`${jetbrainsMono.variable} ${inter.variable} font-sans noise`}>
        {/* Rendered as plain JSX: React hoists these into <head> during SSR.
            (They used to live in next/head, whose contents never made it into
            the App Router HTML output — the JSON-LD was silently missing.) */}
        <link rel="preconnect" href="https://avatars.githubusercontent.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Mohsen Amini",
              alternateName: "mhsenam",
              url: "https://mhsenam.ir/",
              image: "https://mhsenam.ir/profile-photo.png",
              sameAs: [
                "https://github.com/mhsenam",
                "https://www.linkedin.com/in/mhsenam/",
                "https://x.com/Mhsenam",
              ],
              jobTitle: "Full-Stack Engineer",
              description:
                "Full-Stack Engineer with 8+ years of experience building AI-powered products with React, Next.js, and TypeScript.",
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              url: "https://mhsenam.ir/",
              name: "Mohsen Amini Portfolio",
            }),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <ScrollProgressBar />
          <main className="relative z-10">{children}</main>
          {/* Mounted in the root layout (not per-page) so the cursor exists on
              every route and doesn't wait for a page's data to render. It hides
              the native cursor only once it is actually tracking the pointer. */}
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
