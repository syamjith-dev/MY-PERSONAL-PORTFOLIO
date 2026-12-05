import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

const clashDisplay = localFont({
  src: "../../public/fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash",
  display: "swap",
});

const SITE_URL = "https://syamjith.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Syamjith | AI-Assisted Full-Stack Developer",
    template: "%s | Syamjith",
  },
  description:
    "Syamjith is an AI-assisted Full-Stack Developer in Kannur, Kerala building modern responsive websites, Next.js and React applications, APIs, and full-stack web experiences.",
  authors: [{ name: "Syamjith", url: SITE_URL }],
  creator: "Syamjith",
  keywords: [
    "Syamjith",
    "Full-Stack Developer",
    "AI-assisted Developer",
    "Next.js Developer",
    "React Developer",
    "Kannur",
    "Kerala",
    "Web Developer",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.webp",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Syamjith",
    title: "Syamjith | AI-Assisted Full-Stack Developer",
    description:
      "Building digital experiences powered by code and AI. Responsive UI, Next.js, React, TypeScript, Node.js, and secure APIs.",
    images: [
      {
        url: "/images/myImage.webp",
        width: 800,
        height: 1000,
        alt: "Syamjith — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syamjith | AI-Assisted Full-Stack Developer",
    description:
      "Building digital experiences powered by code and AI in Kannur, Kerala.",
    images: ["/images/myImage.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Syamjith",
  alternateName: "Syamjith Full-Stack Developer",
  url: SITE_URL,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Syamjith",
  url: SITE_URL,
  jobTitle: "Full-Stack Developer",
  description:
    "AI-assisted Full-Stack Developer based in Kannur, Kerala specializing in responsive UI, Next.js, React, TypeScript, Node.js, and secure APIs.",
  knowsAbout: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "REST APIs",
    "Full-Stack Web Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={clashDisplay.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-neutral-50 dark:bg-neutral-950 text-neutral-950 dark:text-neutral-50 transition-colors duration-300 selection:bg-neutral-950 selection:text-white dark:selection:bg-white dark:selection:text-neutral-950">
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
