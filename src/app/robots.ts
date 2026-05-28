import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://skillsignature.dev";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: ["/", "/auth/", "/directory"], disallow: ["/dashboard", "/profile", "/projects", "/admin"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
