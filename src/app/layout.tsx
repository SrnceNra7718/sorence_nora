import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteBackground from "@/app/components/effects/SiteBackground";
import { siteConfig } from "@/lib/siteConfig";
import "./globals.css";

const spaceGrotesk = localFont({
  src: [
    {
      path: "../../public/fonts/space-grotesk/space-grotesk-variable.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "../../public/fonts/inter/inter-variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "../../public/fonts/jetbrains-mono/jetbrains-mono-400.woff2",
      weight: "100 800",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Sorence Nora | Frontend Web Developer in the Philippines",
  description:
    "Portfolio of Sorence Nora, a frontend web developer in the Philippines. Explore React, Next.js, and TypeScript projects, case studies, technical skills, and certificates.",
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author.name, url: siteConfig.siteUrl }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  openGraph: {
    title: "Sorence Nora | Frontend Web Developer in the Philippines",
    description:
      "Portfolio of Sorence Nora, a frontend web developer in the Philippines. Explore React, Next.js, and TypeScript projects and case studies.",
    type: "website",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Sorence Nora — frontend web developer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sorence Nora | Frontend Web Developer in the Philippines",
    description:
      "Explore React, Next.js, and TypeScript projects and case studies by Sorence Nora.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon-v2.png",
    apple: "/favicon-v2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,600,1,0&display=swap"
        />
        <meta name="google-site-verification" content="uPh6m1Ga-x4ihr9btRQjfsVvir3KUKTCA3u4MJstUco" />
        <meta name="theme-color" content="#08090b" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="antialiased">
        <SiteBackground>{children}</SiteBackground>
      </body>
    </html>
  );
}
