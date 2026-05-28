"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/index";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Is SkillSignature free to use?",
    a: "Yes! Creating a developer account, building your profile, and submitting projects is completely free. There are no hidden fees or premium tiers for core features.",
  },
  {
    q: "How does the verification process work?",
    a: "When you submit a project, our admin team reviews it for quality, authenticity, and technical merit. They check your GitHub repo, live demo, and project description. Approved projects count towards your verification status.",
  },
  {
    q: "What is the difference between Verified and Top Developer?",
    a: "Verified means your projects have been reviewed and approved by our admin team. Top Developer is an elevated status awarded to developers who consistently submit high-quality, impressive work and demonstrate exceptional skill depth.",
  },
  {
    q: "How long does project review take?",
    a: "Most projects are reviewed within 24-48 hours during weekdays. You'll receive a notification in the app when your project status changes to Approved or Rejected.",
  },
  {
    q: "Can employers contact me through SkillSignature?",
    a: "Your public profile displays your GitHub, LinkedIn, and portfolio links, making it easy for employers to reach you directly through your preferred channels. We don't act as a job board — we give you the verified profile they can trust.",
  },
  {
    q: "What happens if my project is rejected?",
    a: "You'll receive a rejection reason from the admin. You can update your project based on the feedback and resubmit. Common reasons include broken demo links, insufficient description, or inactive GitHub repos.",
  },
  {
    q: "Is my personal data safe?",
    a: "Absolutely. Passwords are hashed with BCrypt (work factor 12). Authentication uses JWT tokens. Only your publicly chosen profile fields are visible to others. We never sell your data.",
  },
];

// JSON-LD FAQ Schema
export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span className="font-semibold text-ink-900 text-sm sm:text-base">{q}</span>
        <ChevronDown className={cn("h-5 w-5 shrink-0 text-ink-400 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && (
        <p className="pb-5 text-sm text-ink-500 leading-relaxed animate-fade-in">{a}</p>
      )}
    </div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="section bg-ink-50" aria-labelledby="faq-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="container-lg">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" description="Everything you need to know before getting started." center />
        <div className="card divide-y divide-ink-100 p-2 sm:p-6">
          {FAQS.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
        </div>
      </div>
    </section>
  );
}
