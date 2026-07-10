import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

/* ── Google Fonts ── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

/* ── SEO Metadata ── */
export const metadata: Metadata = {
  title: {
    default: "Divyansh Ahuja | Software Engineer & Competitive Programmer",
    template: "%s | Divyansh Ahuja",
  },
  description:
    "Software Engineer specializing in MERN Stack, Backend Development, and Competitive Programming. LeetCode Knight with 1982 peak rating. 1900+ problems solved across LeetCode, Codeforces & CodeChef. IIT Ropar Research Intern.",
  keywords: [
    "Divyansh Ahuja",
    "Software Engineer",
    "MERN Stack Developer",
    "Full Stack Developer",
    "Competitive Programmer",
    "LeetCode Knight",
    "Backend Developer",
    "React Developer",
    "Node.js Developer",
    "Chandigarh University",
    "IIT Ropar Research Intern",
    "divyansh ahuja portfolio",
    "divyansh2005",
  ],
  authors: [{ name: "Divyansh Ahuja", url: "https://codolio.com/profile/ypVw6hwn" }],
  creator: "Divyansh Ahuja",
  publisher: "Divyansh Ahuja",
  category: "technology",
  openGraph: {
    title: "Divyansh Ahuja | Software Engineer & Competitive Programmer",
    description:
      "Software Engineer with MERN expertise, IIT Ropar Research experience, and 1900+ coding problems solved. LeetCode Knight · Codeforces Specialist.",
    url: "https://divyanshahuja.dev",
    siteName: "Divyansh Ahuja — Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Divyansh Ahuja — Software Engineer & Competitive Programmer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divyansh Ahuja | Software Engineer & Competitive Programmer",
    description:
      "Software Engineer with MERN expertise, IIT Ropar Research, and 1900+ coding problems solved.",
    images: ["/og-image.png"],
    creator: "@divyanshahuja",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.jpg", type: "image/jpeg" },
    ],
    apple: [
      { url: "/logo.jpg", sizes: "180x180", type: "image/jpeg" },
    ],
    shortcut: "/logo.jpg",
  },
  metadataBase: new URL("https://divyanshahuja.dev"),
  alternates: {
    canonical: "https://divyanshahuja.dev",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn(inter.variable, outfit.variable, jetbrainsMono.variable, "font-sans")}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/logo.jpg" type="image/jpeg" />
        <meta name="theme-color" content="#090d17" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#f0ebe0" media="(prefers-color-scheme: light)" />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <LenisProvider>
            {/* Fixed background grid */}
            <div className="bg-grid" aria-hidden="true" />
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
