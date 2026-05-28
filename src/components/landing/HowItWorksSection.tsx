import { UserPlus, Upload, CheckCircle, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/ui/index";

const STEPS = [
  {
    step:  "01",
    icon:  UserPlus,
    title: "Create Your Account",
    description: "Sign up in under 60 seconds. Choose your primary skill and country. Your developer profile is created automatically.",
    color: "bg-brand-600",
  },
  {
    step:  "02",
    icon:  Upload,
    title: "Submit Your Projects",
    description: "Add your real projects with GitHub links, live demos, tech stacks, and descriptions. Show what you have actually built.",
    color: "bg-purple-600",
  },
  {
    step:  "03",
    icon:  CheckCircle,
    title: "Get Admin Reviewed",
    description: "Expert admins review your projects for quality and authenticity. Approved projects are shown on your public profile.",
    color: "bg-emerald-600",
  },
  {
    step:  "04",
    icon:  Trophy,
    title: "Earn Your Badge",
    description: "Outstanding developers receive Verified or Top Developer status. Share your profile link everywhere and get noticed.",
    color: "bg-amber-600",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section bg-white" aria-labelledby="how-it-works-heading">
      <div className="container-xl">
        <SectionHeading
          eyebrow="How It Works"
          title="From signup to verified in 4 steps"
          description="A simple, transparent process that rewards real talent."
          center
        />

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-ink-200 to-transparent hidden lg:block" aria-hidden="true" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ step, icon: Icon, title, description, color }) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-3xl ${color} shadow-lg shadow-current/20`}>
                    <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink-900 text-xs font-bold text-white">
                    {step}
                  </span>
                </div>
                <h3 className="mb-2 font-display text-base font-bold text-ink-900">{title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
