import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { certificates } from "@/lib/certificates";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";

const staticRoutes = ["/", "/about", "/skills", "/projects", "/blog"];

function absoluteUrl(path: string): string {
  const url = new URL(path, siteConfig.siteUrl);
  url.pathname = url.pathname
    .split("/")
    .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
    .join("/");
  return url.toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
  }).format(new Date());

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.siteUrl}${route}`,
    })),
    ...projects.map((project) => ({
      url: `${siteConfig.siteUrl}/projects/${project.slug}`,
      images: project.images.map(absoluteUrl),
    })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
      lastModified:
        post.dateModified <= today ? post.dateModified : undefined,
      images: [absoluteUrl(post.ogImage)],
    })),
    ...certificates.map((certificate) => ({
      url: `${siteConfig.siteUrl}/about/certificates/${certificate.slug}`,
      images: [absoluteUrl(certificate.image)],
    })),
  ];
}
