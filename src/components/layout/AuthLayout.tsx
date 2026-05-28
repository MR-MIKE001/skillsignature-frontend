import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function AuthLayout({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex min-h-screen">
      {/* Left */}
      <div className="hidden lg:flex lg:w-5/12 flex-col justify-between bg-brand-950 p-12 relative overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          {[160,280,400,520].map(s => (
            <div key={s} className="absolute rounded-full border border-white/10"
              style={{ width:s, height:s, top:"50%", left:"50%", transform:"translate(-50%,-50%)" }} />
          ))}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl" />
        </div>
        <Logo variant="full" size={40} dark className="relative z-10" />
        <div className="relative z-10 space-y-6">
          <blockquote>
            <p className="text-3xl font-display font-bold text-white leading-tight">
              "The platform that makes your skills{" "}
              <span className="text-gold-400">impossible to ignore.</span>"
            </p>
          </blockquote>
          <p className="text-brand-300 text-sm">Join thousands of verified developers worldwide.</p>
          <div className="grid grid-cols-3 gap-3">
            {[{n:"10k+",l:"Developers"},{n:"50k+",l:"Projects"},{n:"98%",l:"Satisfaction"}].map(({n,l}) => (
              <div key={l} className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur-sm">
                <div className="text-xl font-display font-bold text-white">{n}</div>
                <div className="text-xs text-brand-300 mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <Link href="/" className="relative z-10 text-xs text-brand-400 hover:text-brand-200 transition-colors">← Back to home</Link>
      </div>

      {/* Right */}
      <div className="flex flex-1 flex-col items-center justify-center p-6 sm:p-10 bg-ink-50">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:hidden flex items-center justify-between">
            <Logo size={32} />
            <Link href="/" className="text-xs text-ink-500 hover:text-ink-900">← Home</Link>
          </div>
          <div className="card p-8 shadow-xl shadow-ink-900/5">
            <h1 className="mb-1 font-display text-2xl font-bold text-ink-900">{title}</h1>
            {subtitle && <p className="mb-7 text-sm text-ink-500">{subtitle}</p>}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
