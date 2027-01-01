import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { blogContent } from "@/lib/blogContent";
import { certificates } from "@/lib/certificates";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";

const staticRoutes = ["/", "/about", "/skills", "/projects", "/blog"];
const techLogoImages = [
  "/techLogos/css.svg",
  "/techLogos/figma.svg",
  "/techLogos/Html5.svg",
  "/techLogos/java.svg",
  "/techLogos/JavaScript.svg",
  "/techLogos/Nextjs.svg",
  "/techLogos/Photoshop.svg",
  "/techLogos/Postgresql.svg",
  "/techLogos/React.svg",
  "/techLogos/Supabase.svg",
  "/techLogos/Tailwind.svg",
  "/techLogos/Typescript.svg",
];
const staticRouteImages: Record<string, string[]> = {
  "/": [
    "/og-image.svg",
    "/sorence-nora-profile-photo.png",
    "/sorence-nora-portfolio-logo.png",
    "/forProject_Section/trans-tasman-visa-services-before.png",
    "/forProject_Section/trans-tasman-visa-services-after.png",
    ...projects.slice(0, 2).map((project) => project.images[0]),
    ...blogPosts.slice(0, 2).map((post) => post.ogImage),
  ],
  "/about": [
    "/sorence-nora-profile-photo.png",
    "/sorence-nora-cartoon-avatar.png",
    "/sorence-nora-portfolio-logo.png",
    ...techLogoImages,
    ...certificates.map((certificate) => certificate.image),
  ],
  "/projects": projects.map((project) => project.images[0]),
  "/blog": blogPosts.map((post) => post.ogImage),
};

function absoluteUrl(path: string): string {
  const url = new URL(path, siteConfig.siteUrl);
  url.pathname = url.pathname
    .split("/")
    .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
    .join("/");
  return url.toString();
}

function uniqueImages(paths: string[]): string[] {
  return [...new Set(paths)];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
  }).format(new Date());

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.siteUrl}${route}`,
      images: staticRouteImages[route]?.map(absoluteUrl),
    })),
    ...projects.map((project) => ({
      url: `${siteConfig.siteUrl}/projects/${project.slug}`,
      images: uniqueImages(project.images).map(absoluteUrl),
    })),
    ...blogPosts.map((post) => {
      const articleImages = blogContent[post.slug]?.content.flatMap((block) =>
        block.type === "image" ? [block.src] : [],
      ) ?? [];

      return {
        url: `${siteConfig.siteUrl}/blog/${post.slug}`,
        lastModified:
          post.dateModified <= today ? post.dateModified : undefined,
        images: uniqueImages([post.ogImage, ...articleImages]).map(absoluteUrl),
      };
    }),
    ...certificates.map((certificate) => ({
      url: `${siteConfig.siteUrl}/about/certificates/${certificate.slug}`,
      images: [absoluteUrl(certificate.image)],
    })),
  ];
}
