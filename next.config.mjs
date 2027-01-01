/** @type {import('next').NextConfig} */

const renamedImageRedirects = [
  ["/forProject_Section/scs.png", "/forProject_Section/student-clearance-monitor-dashboard.png"],
  ["/forProject_Section/AdminPage.png", "/forProject_Section/student-clearance-monitor-admin-dashboard.png"],
  ["/forProject_Section/CashierPage.png", "/forProject_Section/student-clearance-monitor-cashier-dashboard.png"],
  ["/forProject_Section/ProgHeadPage.png", "/forProject_Section/student-clearance-monitor-program-head-dashboard.png"],
  ["/forProject_Section/RegistrarPage.png", "/forProject_Section/student-clearance-monitor-registrar-dashboard.png"],
  ["/forProject_Section/yenzhen-tailoring/homepage_pagev3.png", "/forProject_Section/yenzhen-tailoring/yenzhen-tailoring-homepage.png"],
  ["/forProject_Section/yenzhen-tailoring/products_page.png", "/forProject_Section/yenzhen-tailoring/yenzhen-tailoring-product-catalog.png"],
  ["/forProject_Section/yenzhen-tailoring/gallery_page.png", "/forProject_Section/yenzhen-tailoring/yenzhen-tailoring-finished-works-gallery.png"],
  ["/forProject_Section/yenzhen-tailoring/about_page.png", "/forProject_Section/yenzhen-tailoring/yenzhen-tailoring-about-brand.png"],
  ["/forProject_Section/yenzhen-tailoring/contact_page.png", "/forProject_Section/yenzhen-tailoring/yenzhen-tailoring-contact-page.png"],
  ["/forProject_Section/yenzhen-tailoring/homepage_mobilev2.png", "/forProject_Section/yenzhen-tailoring/yenzhen-tailoring-mobile-homepage.png"],
  ["/forProject_Section/brows-by-her/homepage_hero.png", "/forProject_Section/brows-by-her/brows-by-her-homepage-hero.png"],
  ["/forProject_Section/brows-by-her/services_page.png", "/forProject_Section/brows-by-her/brows-by-her-brow-services.png"],
  ["/forProject_Section/brows-by-her/gallery_page.png", "/forProject_Section/brows-by-her/brows-by-her-client-transformation-gallery.png"],
  ["/forProject_Section/brows-by-her/pricing_page.png", "/forProject_Section/brows-by-her/brows-by-her-treatment-pricing.png"],
  ["/forProject_Section/brows-by-her/about_page.png", "/forProject_Section/brows-by-her/brows-by-her-about-studio.png"],
  ["/forProject_Section/brows-by-her/booking_page.png", "/forProject_Section/brows-by-her/brows-by-her-appointment-booking.png"],
  ["/forProject_Section/stylish-flow-hair-beauty/homepage_hero.png", "/forProject_Section/stylish-flow-hair-beauty/stylish-flow-hair-beauty-homepage-hero.png"],
  ["/forProject_Section/stylish-flow-hair-beauty/about_section.png", "/forProject_Section/stylish-flow-hair-beauty/stylish-flow-hair-beauty-about-studio.png"],
  ["/forProject_Section/stylish-flow-hair-beauty/services_section.png", "/forProject_Section/stylish-flow-hair-beauty/stylish-flow-hair-beauty-services-menu.png"],
  ["/forProject_Section/stylish-flow-hair-beauty/gallery_section.png", "/forProject_Section/stylish-flow-hair-beauty/stylish-flow-hair-beauty-client-gallery.png"],
  ["/forProject_Section/stylish-flow-hair-beauty/testimonials_section.png", "/forProject_Section/stylish-flow-hair-beauty/stylish-flow-hair-beauty-client-testimonials.png"],
  ["/forProject_Section/stylish-flow-hair-beauty/contact_section.png", "/forProject_Section/stylish-flow-hair-beauty/stylish-flow-hair-beauty-contact-section.png"],
  ["/forProject_Section/subbie-street-garage-proto/homepage_hero.png", "/forProject_Section/subbie-street-garage-proto/subbie-street-garage-prototype-homepage.png"],
  ["/forProject_Section/subbie-street-garage-proto/services_section.png", "/forProject_Section/subbie-street-garage-proto/subbie-street-garage-prototype-services.png"],
  ["/forProject_Section/subbie-street-garage-proto/specialist_section.png", "/forProject_Section/subbie-street-garage-proto/subbie-street-garage-prototype-specialist-services.png"],
  ["/forProject_Section/subbie-street-garage-proto/reviews_section.png", "/forProject_Section/subbie-street-garage-proto/subbie-street-garage-prototype-driver-reviews.png"],
  ["/forProject_Section/subbie-street-garage-proto/contact_section.png", "/forProject_Section/subbie-street-garage-proto/subbie-street-garage-prototype-contact.png"],
  ["/forProject_Section/subbie-street-garage/homepage_hero.png", "/forProject_Section/subbie-street-garage/subbie-street-garage-homepage.png"],
  ["/forProject_Section/subbie-street-garage/services_page.png", "/forProject_Section/subbie-street-garage/subbie-street-garage-services.png"],
  ["/forProject_Section/subbie-street-garage/specialists_page.png", "/forProject_Section/subbie-street-garage/subbie-street-garage-specialists.png"],
  ["/forProject_Section/subbie-street-garage/gallery_page.png", "/forProject_Section/subbie-street-garage/subbie-street-garage-workshop-gallery.png"],
  ["/forProject_Section/subbie-street-garage/quote_page.png", "/forProject_Section/subbie-street-garage/subbie-street-garage-quote-builder.png"],
  ["/forProject_Section/subbie-street-garage/booking_page.png", "/forProject_Section/subbie-street-garage/subbie-street-garage-appointment-booking.png"],
  ["/forProject_Section/seek-migration/homepage_hero.png", "/forProject_Section/seek-migration/seek-migration-homepage.png"],
  ["/forProject_Section/seek-migration/services_section.png", "/forProject_Section/seek-migration/seek-migration-visa-services.png"],
  ["/forProject_Section/seek-migration/destinations_section.png", "/forProject_Section/seek-migration/seek-migration-destinations.png"],
  ["/forProject_Section/seek-migration/stories_section.png", "/forProject_Section/seek-migration/seek-migration-client-stories.png"],
  ["/forProject_Section/seek-migration/contact_section.png", "/forProject_Section/seek-migration/seek-migration-consultation-contact.png"],
  ["/forVlog_Section/AppStructure.png", "/forVlog_Section/nextjs-app-router-project-structure.png"],
  ["/forVlog_Section/RespWebDes.png", "/forVlog_Section/responsive-design-tailwind-css.png"],
  ["/forVlog_Section/TypeScript Strict Mode Best Practices.png", "/forVlog_Section/typescript-strict-mode-best-practices.png"],
  ["/forVlog_Section/Real-Time Data Patterns with Supabase & Next.js.png", "/forVlog_Section/supabase-realtime-data-patterns-nextjs.png"],
  ["/forVlog_Section/Scroll-Reveal Animations with Framer Motion.png", "/forVlog_Section/framer-motion-scroll-reveal-animations.png"],
  ["/forVlog_Section/SEO with JSON-LD in Next.js.png", "/forVlog_Section/nextjs-seo-json-ld-structured-data.png"],
  ["/forVlog_Section/Type-Safe Forms with React Hook Form and Zod.png", "/forVlog_Section/react-hook-form-zod-type-safe-forms.png"],
];

const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self' data:; img-src * data: blob:;",
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-robots-tag",
            value: "index, follow",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
      {
        source: "/certificates/:path*.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Content-Disposition",
            value: "inline",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...renamedImageRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
