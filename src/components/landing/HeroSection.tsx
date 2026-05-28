import Link from "next/link";
import { ArrowRight, CheckCircle, Star, Zap } from "lucide-react";

const TECH_TAGS = ["React", ".NET 8", "TypeScript", "Node.js", "Python", "Docker", "AWS", "Flutter", "PostgreSQL", "GraphQL", "Go", "Kubernetes"];

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-white pt-16"
      aria-label="Hero section"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[700px] rounded-full bg-brand-100/60 blur-[120px]" />
        <div className="absolute top-1/3 -right-20 h-[400px] w-[400px] rounded-full bg-gold-300/20 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-brand-200/30 blur-[80px]" />

        {/* Grid pattern */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container-xl relative z-10 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">

          {/* Eyebrow pill */}
          <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-700 shadow-sm">
            <Zap className="h-3.5 w-3.5 text-brand-500" />
            <span>The developer verification platform</span>
            <span className="h-1 w-1 rounded-full bg-brand-400" />
            <span className="text-brand-500">Free to join</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up font-display text-5xl font-extrabold text-ink-950 sm:text-6xl lg:text-7xl mb-6" style={{ animationDelay: "0.1s" }}>
            Your skills deserve{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
                verification
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M2 9C50 3 150 1 298 9" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up mx-auto mb-10 max-w-2xl text-lg text-ink-500 leading-relaxed sm:text-xl" style={{ animationDelay: "0.2s" }}>
            SkillSignature lets developers showcase real projects, earn verified badges from expert admins,
            and build a portfolio that proves — not just claims — their expertise.
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4 mb-16" style={{ animationDelay: "0.3s" }}>
            <Link href="/auth/signup" className="btn-primary text-base py-4 px-8 rounded-2xl shadow-xl shadow-brand-600/20">
              Start for Free <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/auth/login" className="btn-secondary text-base py-4 px-8 rounded-2xl">
              Sign In
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="animate-fade-up flex flex-wrap items-center justify-center gap-6 text-sm text-ink-500 mb-16" style={{ animationDelay: "0.4s" }}>
            {[
              "No credit card required",
              "Free developer account",
              "Admin-verified badges",
            ].map((t) => (
              <div key={t} className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>{t}</span>
              </div>
            ))}
          </div>

          {/* Floating tech tags */}
          <div className="animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-ink-400">Showcase any technology</p>
            <div className="flex flex-wrap justify-center gap-2">
              {TECH_TAGS.map((tag, i) => (
                <span
                  key={tag}
                  className="skill-tag shadow-sm"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="animate-fade-up mx-auto mt-20 max-w-3xl" style={{ animationDelay: "0.6s" }}>
          <div className="card p-1 shadow-xl shadow-ink-900/5">
            <div className="grid grid-cols-3 divide-x divide-ink-100 rounded-2xl bg-white">
              {[
                { n: "10,000+", label: "Developers",     icon: "👩‍💻" },
                { n: "50,000+", label: "Projects Shared", icon: "🚀" },
                { n: "98%",     label: "Satisfaction",    icon: "⭐" },
              ].map(({ n, label, icon }) => (
                <div key={label} className="flex flex-col items-center py-6 px-4">
                  <span className="text-2xl mb-1">{icon}</span>
                  <span className="font-display text-2xl font-bold text-ink-900">{n}</span>
                  <span className="text-xs text-ink-500 mt-0.5">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
