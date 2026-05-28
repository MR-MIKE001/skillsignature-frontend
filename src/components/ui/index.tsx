"use client";
import Image from "next/image";
import { cn, getInitials, statusBadgeClass } from "@/lib/utils";

export function Avatar({ name, src, size = "md" }: { name: string; src?: string|null; size?: "xs"|"sm"|"md"|"lg"|"xl" }) {
  const s = { xs:"h-6 w-6 text-xs", sm:"h-8 w-8 text-xs", md:"h-10 w-10 text-sm", lg:"h-14 w-14 text-base", xl:"h-20 w-20 text-xl" };
  if (src) return (
    <div className={cn("relative shrink-0 overflow-hidden rounded-full", s[size])}>
      <Image src={src} alt={name} fill className="object-cover" />
    </div>
  );
  return (
    <div className={cn("flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-bold text-white", s[size])}>
      {getInitials(name)}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const label = status === "TopDeveloper" ? "Top Developer" : status;
  return <span className={statusBadgeClass(status)}>{label}</span>;
}

export function SkillTag({ label }: { label: string }) {
  return <span className="skill-tag">{label}</span>;
}

export function Spinner({ size = "md", className }: { size?: "sm"|"md"|"lg"; className?: string }) {
  const s = { sm:"h-4 w-4", md:"h-6 w-6", lg:"h-10 w-10" };
  return <div className={cn("animate-spin rounded-full border-2 border-brand-600 border-t-transparent", s[size], className)} />;
}

export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Spinner size="lg" />
    </div>
  );
}

export function EmptyState({ icon, title, description, action }: {
  icon: React.ReactNode; title: string; description?: string; action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 rounded-3xl bg-ink-100 p-5 text-ink-400">{icon}</div>
      <h3 className="mb-1 font-display font-semibold text-ink-700">{title}</h3>
      {description && <p className="mb-5 text-sm text-ink-500 max-w-xs">{description}</p>}
      {action}
    </div>
  );
}

export function Modal({ open, onClose, title, children }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="card relative z-10 w-full max-w-lg animate-fade-up p-6 sm:p-8">
        <h2 className="mb-5 font-display text-lg font-bold text-ink-900">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description, center = false }: {
  eyebrow?: string; title: string; description?: string; center?: boolean;
}) {
  return (
    <div className={cn("mb-12", center && "text-center mx-auto max-w-2xl")}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg text-ink-500 leading-relaxed">{description}</p>}
    </div>
  );
}
