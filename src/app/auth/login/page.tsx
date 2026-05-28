import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { AuthLayout } from "@/components/layout/AuthLayout";

export const metadata: Metadata = {
  title:       "Sign In",
  description: "Sign in to your SkillSignature account to manage your developer profile, submit projects, and track your verification status.",
  robots:      { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your SkillSignature account">
      <LoginForm />
    </AuthLayout>
  );
}
