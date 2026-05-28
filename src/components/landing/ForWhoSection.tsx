import { Code2, Briefcase, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/index";

const AUDIENCES = [
  {
    icon:  Code2,
    title: "Developers",
    color: "border-brand-200 bg-brand-50",
    iconBg: "bg-brand-100 text-brand-600",
    points: [
      "Build a verified portfolio that stands out",
      "Prove your skills with real approved projects",
      "Get discovered by recruiters and companies",
      "Earn Top Developer status for excellence",
      "Share a single link with your entire profile",
    ],
  },
  {
    icon:  Briefcase,
    title: "Employers & Recruiters",
    color: "border-emerald-200 bg-emerald-50",
    iconBg: "bg-emerald-100 text-emerald-600",
    points: [
      "Browse admin-verified developer profiles",
      "Filter by skill, country, and verification status",
      "See real project portfolios, not just CVs",
      "Identify top-rated talent instantly",
      "Confident hiring backed by expert review",
    ],
  },
  {
    icon:  Users,
    title: "Tech Communities",
    color: "border-purple-200 bg-purple-50",
    iconBg: "bg-purple-100 text-purple-600",
    points: [
      "Discover developers to collaborate with",
      "Find contributors for open source projects",
      "Connect with verified talent worldwide",
      "Build teams with confidence",
      "Explore diverse global tech talent",
    ],
  },
];

const TESTIMONIALS = [
  {
    quote: "SkillSignature gave my portfolio the credibility it was missing. Within a week of getting verified, I had three interviews.",
    name:  "Adaeze Okonkwo",
    role:  "Full Stack Developer",
    country: "🇳🇬 Nigeria",
    badge: "Top Developer",
  },
  {
    quote: "As a recruiter, I love that I can filter by verified developers only. It cuts my screening time in half.",
    name:  "James Whitmore",
    role:  "Tech Recruiter",
    country: "🇬🇧 United Kingdom",
    badge: "Recruiter",
  },
  {
    quote: "The admin review process is thorough and fair. Having an actual human verify my projects means so much more than any automated badge.",
    name:  "Kwame Asante",
    role:  "Backend Engineer",
    country: "🇬🇭 Ghana",
    badge: "Verified Developer",
  },
];

export function ForWhoSection() {
  return (
    <>
      <section id="for-who" className="section bg-ink-50" aria-labelledby="for-who-heading">
        <div className="container-xl">
          <SectionHeading
            eyebrow="Who It's For"
            title="Built for everyone in tech"
            description="Whether you're a developer, recruiter, or community builder — SkillSignature has real value for you."
            center
          />

          <div className="grid gap-6 md:grid-cols-3">
            {AUDIENCES.map(({ icon: Icon, title, color, iconBg, points }) => (
              <article key={title} className={`rounded-3xl border-2 ${color} p-8`}>
                <div className={`mb-5 inline-flex rounded-2xl p-3.5 ${iconBg}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mb-4 font-display text-xl font-bold text-ink-900">{title}</h3>
                <ul className="space-y-3">
                  {points.map(p => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-ink-600">
                      <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-white" aria-label="Testimonials">
        <div className="container-xl">
          <SectionHeading eyebrow="Testimonials" title="Developers love SkillSignature" center />
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map(({ quote, name, role, country, badge }) => (
              <blockquote key={name} className="card-hover p-7 flex flex-col">
                <div className="mb-4 flex gap-1 text-amber-400" aria-label="5 stars">
                  {[...Array(5)].map((_, i) => <span key={i} aria-hidden="true">★</span>)}
                </div>
                <p className="mb-6 text-sm text-ink-600 leading-relaxed italic flex-1">"{quote}"</p>
                <footer className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-bold text-white text-sm">
                    {name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{name}</p>
                    <p className="text-xs text-ink-500">{role} · {country}</p>
                  </div>
                  <span className="ml-auto rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">{badge}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
