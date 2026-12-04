import type { Metadata } from "next";
import CustomCursor from "@/app/components/effects/CustomCursor";
import ScrollReveal from "@/app/components/effects/ScrollReveal";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import HomeClient from "@/app/components/home/HomeClient";
import Intro from "@/app/sections/Intro";
import Stack from "@/app/sections/Stack";
import Work from "@/app/sections/Work";
import About from "@/app/sections/About";
import Blog from "@/app/sections/Blog";
import Contact from "@/app/sections/Contact";
import JsonLd from "@/app/components/SEO/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import {
  personJsonLd,
  websiteJsonLd,
  profilePageJsonLd,
} from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Sorence Nora | Frontend Web Developer in the Philippines",
  description:
    "Portfolio of Sorence Nora, a frontend web developer in the Philippines. Explore React, Next.js, and TypeScript projects, case studies, technical skills, and certificates.",
  alternates: { canonical: siteConfig.siteUrl },
  openGraph: {
    title: "Sorence Nora | Frontend Web Developer in the Philippines",
    description:
      "Explore React, Next.js, and TypeScript projects and case studies by Sorence Nora, a frontend web developer in the Philippines.",
    url: siteConfig.siteUrl,
    type: "website",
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
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          personJsonLd(),
          websiteJsonLd(),
          profilePageJsonLd(),
        ]}
      />

      <main id="top" className="circuit-main">
        <CustomCursor />
        <ScrollReveal />
        <Navbar />
        <HomeClient />
        <Intro />
        <Stack />
        <Work />
        <About />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
