import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { site, profiles } from "@/lib/profile";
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
  preload: false,
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

/* ── SEO Metadata ── */
const title = "Divyansh Ahuja | Software Engineer, Generative AI & Full Stack Developer";
const description = "Divyansh Ahuja is a final-year Computer Science and Engineering student graduating in 2027, IIT Ropar Research Intern, Generative AI and Full Stack Developer, LeetCode Knight, and Codeforces Specialist with 1,700+ coding problems solved.";

export const metadata: Metadata = {
  title, description,
  keywords: ["Divyansh Ahuja","Software Engineer","Generative AI Developer","Agentic AI Developer","AI Engineer","LangChain Developer","LangGraph Developer","RAG Developer","Python Developer","Backend Developer","Full Stack Developer","MERN Stack Developer","AWS Developer","Cloud Developer","Competitive Programmer","IIT Ropar Research Intern","Chandigarh University","2027 Graduate"],
  openGraph: { title, description, url: site, type: "profile", images: ["/avatar.jpg"] },
  twitter: { card: "summary", title, description, images: ["/avatar.jpg"] },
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
  metadataBase: new URL(site),
  alternates: {
    canonical: site,
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={cn(inter.variable, outfit.variable, jetbrainsMono.variable, "font-sans")}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/logo.jpg" type="image/jpeg" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Person", name: "Divyansh Ahuja",
          url: site, jobTitle: "Software Engineer", sameAs: Object.values(profiles),
        }) }} />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
