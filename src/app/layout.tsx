import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/lib/auth-context";
import "@/styles/globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://skillsignature.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:  "SkillSignature — Verify Your Developer Identity",
    template: "%s — SkillSignature",
  },
  description: "SkillSignature is the verified developer portfolio platform. Showcase your real projects, get verified by expert admins, and stand out to employers worldwide.",
  keywords: ["developer portfolio", "skill verification", "developer profile", "verified developer", "project showcase", "tech talent", "SkillSignature"],
  authors:  [{ name: "SkillSignature", url: SITE_URL }],
  creator:  "SkillSignature",
  publisher:"SkillSignature",
  robots:   { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type:     "website",
    locale:   "en_US",
    url:       SITE_URL,
    siteName: "SkillSignature",
    title:    "SkillSignature — Verify Your Developer Identity",
    description: "Showcase your skills, submit projects, and get verified as a top developer.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SkillSignature Platform" }],
  },
  twitter: {
    card:        "summary_large_image",
    site:        "@skillsignature",
    creator:     "@skillsignature",
    title:       "SkillSignature — Verify Your Developer Identity",
    description: "Showcase your skills, submit projects, and get verified as a top developer.",
    images:      ["/og-image.png"],
  },
  icons: {
    icon:        [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
    apple:       [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut:    "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  alternates: { canonical: SITE_URL },
};

// JSON-LD structured data for the organisation
const jsonLd = {
  "@context": "https://schema.org",
  "@type":    "Organization",
  name:       "SkillSignature",
  url:         SITE_URL,
  logo:       `${SITE_URL}/og-image.png`,
  description:"The verified developer portfolio platform",
  sameAs:     ["https://twitter.com/skillsignature", "https://github.com/skillsignature"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                borderRadius: "16px",
                fontFamily:   "var(--font-body)",
                fontSize:     "14px",
                fontWeight:   500,
                boxShadow:    "0 8px 24px rgba(0,0,0,0.10)",
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
