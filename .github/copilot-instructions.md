# Image and image SEO requirements

When adding or changing an image in this repository:

- Use a descriptive, lowercase kebab-case filename that identifies the project or subject and what the image shows. Avoid generic names such as `image.png`, `homepage.png`, or `screenshot-1.png`.
- Store public images in the appropriate directory under `public/`. Use direct public asset paths in application data; do not put `/_next/image` optimizer URLs in metadata, JSON-LD, or the sitemap.
- Add meaningful, image-specific `alt` text to informative images. Include project or client context only when it helps describe the image; use empty alt text for decorative images.
- Keep project image URLs and their matching alt text together in `src/lib/projects.ts`. Keep article cover images with their post metadata/content.
- Add each page's relevant direct image URLs to the `images` array in `src/app/sitemap.ts`. Include all project gallery images on their case-study routes and article cover/inline images on their article routes.
- Render indexable project gallery images in server-rendered page markup. Do not rely solely on client-only carousel state to expose images to crawlers. Use `next/image` with explicit dimensions or `fill` and accurate `sizes`.
- Prioritize only above-the-fold/LCP images; lazy-load below-the-fold imagery to protect Core Web Vitals.
- For image-bearing detail routes, keep Open Graph and Twitter image URLs absolute and direct. Update relevant `ImageObject`/`CreativeWork` JSON-LD when project images change.
- If an already-published image URL must be renamed, add a permanent redirect from its old URL to the new URL and update all code, metadata, structured data, sitemap entries, and docs that referenced it.
- Before finishing, verify every referenced public image exists and run the project's type check and production build.
