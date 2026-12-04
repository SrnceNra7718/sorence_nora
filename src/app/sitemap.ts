import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { certificates } from "@/lib/certificates";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";

const staticRoutes = ["/", "/about", "/skills", "/projects", "/blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.siteUrl}${route}`,
    })),
    ...projects.map((project) => ({
      url: `${siteConfig.siteUrl}/projects/${project.slug}`,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
    })),
    ...certificates.map((certificate) => ({
      url: `${siteConfig.siteUrl}/about/certificates/${certificate.slug}`,
    })),
  ];
}
