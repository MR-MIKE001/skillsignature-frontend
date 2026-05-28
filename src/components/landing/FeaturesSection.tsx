import { Shield, FolderGit2, Users, Star, Search, Lock } from "lucide-react";
import { SectionHeading } from "@/components/ui/index";

const FEATURES = [
  {
    icon:  Shield,
    color: "bg-brand-100 text-brand-600",
    title: "Admin-Verified Badges",
    description: "Real experts review your submitted projects and award Verified or Top Developer badges — no self-certification, no faking it.",
  },
  {
    icon:  FolderGit2,
    color: "bg-emerald-100 text-emerald-600",
    title: "Project Portfolio",
    description: "Submit unlimited projects with GitHub links, live demos, and tech stacks. Every approved project strengthens your credibility.",
  },
  {
    icon:  Users,
    color: "bg-purple-100 text-purple-600",
    title: "Developer Directory",
    description: "Browse verified developers by skill, country, and status. Perfect for recruiters, collaborators, and potential clients.",
  },
  {
    icon:  Star,
    color: "bg-amber-100 text-amber-600",
    title: "Top Developer Status",
    description: "Outstanding developers earn a Top Developer badge — a mark of excellence that puts you above the crowd.",
  },
  {
    icon:  Search,
    color: "bg-sky-100 text-sky-600",
    title: "Discoverable Profile",
    description: "Your public profile is SEO-optimised and fully shareable. One link to showcase everything you've built and achieved.",
  },
  {
    icon:  Lock,
    color: "bg-red-100 text-red-600",
    title: "Secure & Private",
    description: "JWT authentication, bcrypt password hashing, and role-based access ensure your data stays safe at all times.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="section bg-ink-50" aria-labelledby="features-heading">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to stand out"
          description="SkillSignature gives you professional tools to prove your expertise, not just claim it."
          center
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, color, title, description }) => (
            <article key={title} className="card-hover p-7 group">
              <div className={`mb-5 inline-flex rounded-2xl p-3.5 ${color} transition-transform group-hover:scale-110`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-display text-lg font-bold text-ink-900">{title}</h3>
              <p className="text-sm text-ink-500 leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
