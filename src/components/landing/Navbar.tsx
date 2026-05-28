"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#features",    label: "Features" },
  { href: "#how-it-works",label: "How It Works" },
  { href: "#for-who",     label: "For Who" },
  { href: "#faq",         label: "FAQ" },
];

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <header className={cn(
      "fixed inset-x-0 top-0 z-50 transition-all duration-300",
      scrolled ? "bg-white/90 backdrop-blur-xl border-b border-ink-100 shadow-sm" : "bg-transparent"
    )}>
      <nav className="container-xl flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="btn-ghost text-sm">{label}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/auth/login"  className="btn-ghost text-sm">Sign in</Link>
          <Link href="/auth/signup" className="btn-primary text-sm py-2.5 px-5">Get Started Free</Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden btn-ghost p-2" aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-b border-ink-100 px-4 pb-6 pt-2 animate-slide-down">
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium text-ink-700 border-b border-ink-50 last:border-0">
              {label}
            </a>
          ))}
          <div className="mt-4 flex flex-col gap-2">
            <Link href="/auth/login"  className="btn-secondary w-full justify-center text-sm">Sign in</Link>
            <Link href="/auth/signup" className="btn-primary  w-full justify-center text-sm">Get Started Free</Link>
          </div>
        </div>
      )}
    </header>
  );
}
