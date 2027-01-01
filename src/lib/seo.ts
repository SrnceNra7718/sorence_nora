import { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

function absoluteUrl(url: string): string {
  return new URL(url, siteConfig.siteUrl).toString();
}

export function createMetadata(params: {
  title?: string;
  description?: string;
  keywords?: string[];
  canonical?: string;
  images?: Array<{
    url: string;
    width?: number;
    height?: number;
    alt: string;
  }>;
  noIndex?: boolean;
  openGraph?: {
    type?: "website" | "article" | "profile" | "book";
  };
}): Metadata {
  const title = params.title
    ? `${params.title} | ${siteConfig.name}`
    : siteConfig.title;
  const description = params.description ?? siteConfig.description;
  const canonicalUrl = params.canonical ?? siteConfig.siteUrl;
  const ogImage = params.images?.[0] ?? {
    url: `${siteConfig.siteUrl}/sorence-nora-profile-photo.png`,
    width: 400,
    height: 400,
    alt: `${siteConfig.name} — ${siteConfig.author.jobTitle}`,
  };

  const metadata: Metadata = {
    title,
    description,
    keywords: params.keywords ?? siteConfig.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      type: params.openGraph?.type ?? "website",
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.localeLong,
      images: [
        {
          url: ogImage.url,
          width: ogImage.width,
          height: ogImage.height,
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
    robots: params.noIndex
      ? {
          index: false,
          follow: false,
        }
      : undefined,
  };

  return metadata;
}

export function personJsonLd(): Record<string, unknown> {
  const socialSameAs = Object.entries(siteConfig.social)
    .filter(([key]) => key !== "email")
    .map(([, value]) => value as string);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.siteUrl}/#person`,
    name: siteConfig.author.name,
    url: siteConfig.siteUrl,
    jobTitle: siteConfig.author.jobTitle,
    description: siteConfig.author.bio,
    email: siteConfig.social.email,
    homeLocation: {
      "@type": "Place",
      name: siteConfig.location,
    },
    image: {
      "@type": "ImageObject",
      url: siteConfig.author.image,
      width: siteConfig.author.imageWidth,
      height: siteConfig.author.imageHeight,
    },
    ...(socialSameAs.length > 0
      ? { sameAs: socialSameAs }
      : {}),
    knowsAbout: siteConfig.topics,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#website`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    author: { "@id": `${siteConfig.siteUrl}/#person` },
    publisher: { "@id": `${siteConfig.siteUrl}/#person` },
    inLanguage: siteConfig.localeLong,
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${siteConfig.siteUrl}${item.href}`,
    })),
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  tags?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    url: `${siteConfig.siteUrl}/blog/${article.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.siteUrl}/blog/${article.slug}`,
    },
    headline: article.title,
    description: article.description,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/sorence-nora-portfolio-logo.png`,
        width: 400,
        height: 400,
      },
    },
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    image: absoluteUrl(
      article.image ?? `${siteConfig.siteUrl}/sorence-nora-profile-photo.png`,
    ),
    articleSection: "Blog",
    keywords: article.tags ? article.tags.join(", ") : undefined,
  };
}

export function projectJsonLd(project: {
  name: string;
  description: string;
  slug: string;
  images: Array<{
    url: string;
    caption?: string;
  }>;
  dateCreated: string;
  author: string;
  url?: string;
  programmingLanguage?: string[];
  applicationCategory?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    url: absoluteUrl(
      project.url ?? `${siteConfig.siteUrl}/projects/${project.slug}`,
    ),
    image: project.images.map((image) => ({
      "@type": "ImageObject",
      url: absoluteUrl(image.url),
      contentUrl: absoluteUrl(image.url),
      ...(image.caption ? { caption: image.caption } : {}),
    })),
    author: {
      "@type": "Person",
      name: project.author,
    },
    dateCreated: project.dateCreated,
    keywords: project.programmingLanguage
      ? project.programmingLanguage.join(", ")
      : undefined,
    creativeWorkStatus: "Published",
    inLanguage: "en",
  };
}

export function profilePageJsonLd(url = siteConfig.siteUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    name: `${siteConfig.name} | Full-Stack Web Developer Portfolio`,
    url,
    mainEntity: personJsonLd(),
  };
}

export function certificateJsonLd(certificate: {
  title: string;
  description?: string;
  credentialId?: string;
  dateISO?: string;
  issueDate?: string;
  courseType?: string;
  issuer: string;
  slug: string;
  image?: string;
  skills?: string[];
  learningPath?: {
    provider: string;
    title: string;
  };
}): Record<string, unknown> {
  const recognizedBy: Record<string, unknown> = {
    "@type": "Organization",
    name: certificate.issuer,
  };

  const credential: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: certificate.title,
    credentialCategory: certificate.courseType ?? "Certificate",
    recognizedBy,
    url: `${siteConfig.siteUrl}/about/certificates/${certificate.slug}`,
    inLanguage: "en",
  };

  if (certificate.image) {
    credential.image = absoluteUrl(certificate.image);
  }
  if (certificate.credentialId) {
    credential.identifier = certificate.credentialId;
  }
  if (certificate.description) {
    credential.description = certificate.description;
  }
  if (certificate.dateISO) {
    credential.dateCreated = certificate.dateISO;
  }
  if (certificate.skills && certificate.skills.length > 0) {
    credential.educationalAlignment = certificate.skills.map((skill) => ({
      "@type": "AlignmentObject",
      alignmentType: "assesses",
      targetName: skill,
    }));
  }
  if (certificate.learningPath) {
    credential.partOf = {
      "@type": "Course",
      name: certificate.learningPath.title,
      provider: {
        "@type": "Organization",
        name: certificate.learningPath.provider,
      },
    };
  }

  return credential;
}

export function certificateCollectionJsonLd(certificates: {
  title: string;
  issuer: string;
  slug: string;
}[]) {
  const collection = certificates.map((cert, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "EducationalOccupationalCredential",
      name: cert.title,
      recognizedBy: {
        "@type": "Organization",
        name: cert.issuer,
      },
      url: `${siteConfig.siteUrl}/about/certificates/${cert.slug}`,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sorence Nora — Certifications",
    description:
      "Certificates and certifications earned by Sorence Nora, a frontend web developer.",
    itemListElement: collection,
    about: personJsonLd(),
  };
}
