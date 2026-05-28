import { cn } from "@/lib/utils";

export function Logo({ size = 36, className, variant = "full", dark = false }: {
  size?: number; className?: string; variant?: "full"|"icon"; dark?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5 shrink-0", className)}>
      <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="SkillSignature logo">
        <rect width="44" height="44" rx="12" fill="url(#lg1)" />
        {/* S-curve signature path */}
        <path d="M14 17C14 14.2 16.2 12 19 12H25C27.8 12 30 14.2 30 17C30 19.8 27.8 22 25 22H19C16.2 22 14 24.2 14 27C14 29.8 16.2 32 19 32H26" stroke="white" strokeWidth="3" strokeLinecap="round" />
        {/* Verification tick */}
        <path d="M23 27L25.5 29.5L31 24" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="lg1" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366f1" />
            <stop offset="1" stopColor="#4338ca" />
          </linearGradient>
        </defs>
      </svg>
      {variant === "full" && (
        <span style={{ fontFamily: "var(--font-display)" }} className={cn("text-xl font-bold tracking-tight", dark ? "text-white" : "text-ink-900")}>
          Skill<span className="text-brand-500">Signature</span>
        </span>
      )}
    </div>
  );
}
