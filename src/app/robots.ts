import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/private/", "/admin/"],
      },
      {
        userAgent: "Googlebot",
        allow: [
          "/",
          "/_next/image",
          "/_next/static/",
          "/forProject_Section/",
          "/forVlog_Section/",
        ],
        disallow: ["/api/", "/private/", "/admin/"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: [
          "/",
          "/_next/image",
          "/_next/static/",
          "/forProject_Section/",
          "/forVlog_Section/",
          "/certificates/",
        ],
        disallow: ["/api/", "/private/", "/admin/"],
      },
    ],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
