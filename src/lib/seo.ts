import type { Metadata } from "next";

const SITE_URL  = process.env.NEXT_PUBLIC_SITE_URL ?? "https://skillsignature.dev";
const SITE_NAME = "SkillSignature";
const DEFAULT_DESCRIPTION = "SkillSignature is the verified developer portfolio platform. Showcase your projects, get verified by expert admins, and stand out to employers worldwide.";

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  image = "/og-image.png",
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Verify Your Developer Identity`;
  const url       = `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates:   { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title:       fullTitle,
      description,
      url,
      siteName:    SITE_NAME,
      type:        "website",
      locale:      "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card:        "summary_large_image",
      title:       fullTitle,
      description,
      images:      [image],
      creator:     "@skillsignature",
    },
    keywords: [
      "developer portfolio", "skill verification", "developer profile",
      "verified developer", "project showcase", "tech talent", "developer platform",
      "SkillSignature", "developer identity", "coding portfolio",
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
  };
}
