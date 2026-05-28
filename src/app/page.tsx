import type { Metadata } from "next";
import { LandingNav }       from "@/components/landing/Navbar";
import { HeroSection }      from "@/components/landing/HeroSection";
import { FeaturesSection }  from "@/components/landing/FeaturesSection";
import { HowItWorksSection }from "@/components/landing/HowItWorksSection";
import { ForWhoSection }    from "@/components/landing/ForWhoSection";
import { FAQSection }       from "@/components/landing/FAQSection";
import { CTASection }       from "@/components/landing/CTASection";
import { Footer }           from "@/components/landing/Footer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://skillsignature.dev";

export const metadata: Metadata = {
  title:       "SkillSignature — Verify Your Developer Identity",
  description: "SkillSignature is the verified developer portfolio platform. Showcase real projects, earn admin-verified badges, and get discovered by employers worldwide. Free to join.",
  alternates:  { canonical: SITE_URL },
  openGraph: {
    title:       "SkillSignature — Verify Your Developer Identity",
    description: "Showcase real projects, earn admin-verified badges, and get discovered by employers. The platform that proves your skills.",
    url:          SITE_URL,
    type:        "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SkillSignature — Verify Your Developer Identity" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "SkillSignature — Verify Your Developer Identity",
    description: "Showcase real projects, earn admin-verified badges, and get discovered by employers.",
    images:      ["/og-image.png"],
  },
};

// JSON-LD: Software Application schema
const appJsonLd = {
  "@context":          "https://schema.org",
  "@type":             "SoftwareApplication",
  name:                "SkillSignature",
  applicationCategory: "DeveloperApplication",
  operatingSystem:     "Web",
  url:                  SITE_URL,
  description:         "The verified developer portfolio platform. Showcase real projects, earn admin-verified badges, and get discovered by employers worldwide.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "1240" },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />

      {/* Skip to main content - accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white focus:text-sm focus:font-semibold">
        Skip to main content
      </a>

      <LandingNav />

      <main id="main-content">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ForWhoSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
