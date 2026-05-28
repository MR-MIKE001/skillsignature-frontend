import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const FOOTER_LINKS = {
  Platform:  [
    { href: "/auth/signup",  label: "Get Started" },
    { href: "/auth/login",   label: "Sign In" },
    // { href: "/directory",    label: "Developer Directory" },
  ],
  Developers: [
    { href: "#features",    label: "Features" },
    { href: "#how-it-works",label: "How It Works" },
    { href: "#faq",         label: "FAQ" },
  ],
  Company: [
    { href: "#",            label: "About" },
    { href: "#",            label: "Blog" },
    { href: "#",            label: "Contact" },
  ],
  Legal: [
    { href: "#",            label: "Privacy Policy" },
    { href: "#",            label: "Terms of Service" },
    { href: "#",            label: "Cookie Policy" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-white" role="contentinfo">
      <div className="container-xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo className="mb-4" />
            <p className="mb-6 text-sm text-ink-500 leading-relaxed max-w-xs">
              The verified developer portfolio platform. Prove your skills with real projects and expert-reviewed badges.
            </p>
            <div className="flex gap-3">
              {/* Social links */}
              {[
                { href: "#", label: "Twitter / X", icon: "𝕏" },
                { href: "#",  label: "GitHub",      icon: "⌥" },
                { href: "#", label: "LinkedIn", icon: "in" },
              ].map(({ href, label, icon }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink-200 text-sm font-bold text-ink-600 hover:bg-ink-50 hover:border-ink-300 transition-colors">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-ink-400">{group}</h3>
              <ul className="space-y-3" role="list">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-ink-600 hover:text-ink-900 transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ink-100 pt-8">
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} SkillSignature. All rights reserved.
          </p>
          <p className="text-xs text-ink-400">
            Built for developers, by LinksNigeria. 🚀
          </p>
        </div>
      </div>
    </footer>
  );
}
