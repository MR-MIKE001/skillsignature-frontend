import type { Metadata } from "next";
import { SignUpForm } from "./SignUpForm";
import { AuthLayout } from "@/components/layout/AuthLayout";

export const metadata: Metadata = {
  title:       "Create Your Free Account",
  description: "Join SkillSignature for free. Create your developer profile, submit projects, and earn verified badges. No credit card required.",
  openGraph: {
    title:       "Create Your Free Developer Account — SkillSignature",
    description: "Join thousands of verified developers. Free to join, no credit card required.",
  },
};

export default function SignUpPage() {
  return (
    <AuthLayout title="Create your account" subtitle="Join the SkillSignature developer community — free forever">
      <SignUpForm />
    </AuthLayout>
  );
}
