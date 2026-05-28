import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="section bg-white" aria-label="Call to action">
      <div className="container-xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-950 px-6 py-20 text-center sm:px-12">
          {/* Background decorations */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full border border-white/10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[32rem] w-[32rem] rounded-full border border-white/5" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-300">
              Join 10,000+ developers
            </p>
            <h2 className="mb-4 font-display text-4xl font-extrabold text-white sm:text-5xl">
              Ready to get verified?
            </h2>
            <p className="mb-10 text-lg text-brand-200 leading-relaxed">
              Stop letting your skills go unnoticed. Create your SkillSignature profile today,
              submit your best projects, and earn the badge that proves you are the real deal.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-brand-700 shadow-xl transition-all hover:bg-brand-50 hover:shadow-2xl active:scale-95"
              >
                Create Free Account <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/30 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-white/10 active:scale-95"
              >
                Sign In
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-brand-300">
              {["Free forever", "No credit card", "Setup in 2 minutes"].map(t => (
                <div key={t} className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-brand-400" aria-hidden="true" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
