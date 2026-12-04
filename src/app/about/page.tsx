import React from "react";
import { Metadata } from "next";
import PageLayout from "@/app/components/layout/PageLayout";
import { siteConfig } from "@/lib/siteConfig";
import {
  personJsonLd,
  breadcrumbJsonLd,
  profilePageJsonLd,
  certificateCollectionJsonLd,
} from "@/lib/seo";
import JsonLd from "@/app/components/SEO/JsonLd";
import AboutSections from "@/app/components/about/AboutSections";
import { certificates } from "@/lib/certificates";

export const metadata: Metadata = {
  title: "About Sorence Nora | Frontend Developer",
  description:
    "Meet Sorence Nora, a frontend web developer in the Philippines. Explore my development journey, technical focus, learning path, and verified certificates.",
  keywords: [
    "Sorence Nora",
    "frontend web developer Philippines",
    "about Sorence Nora",
    "web developer portfolio",
    "React developer",
    "Next.js developer",
    "TypeScript developer",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/about` },
  openGraph: {
    title: "About Sorence Nora | Frontend Developer",
    description:
      "Learn about Sorence Nora's development journey, technical focus, and verified certificates.",
    url: `${siteConfig.siteUrl}/about`,
    type: "profile",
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
    title: "About Sorence Nora | Frontend Developer",
    description:
      "Learn about Sorence Nora's development journey, technical focus, and verified certificates.",
    images: ["/og-image.svg"],
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

const AboutPage = () => {
  return (
    <PageLayout>
      <JsonLd
        data={[
          personJsonLd(),
          breadcrumbJsonLd(breadcrumbs),
          profilePageJsonLd(`${siteConfig.siteUrl}/about`),
          certificateCollectionJsonLd(certificates),
        ]}
      />
      <AboutSections />
    </PageLayout>
  );
};

export default AboutPage;
