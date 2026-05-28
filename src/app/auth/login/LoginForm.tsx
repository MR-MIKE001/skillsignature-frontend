"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useState } from "react";
import { authApi } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import type { AuthUser, LoginRequest } from "@/types";

export function LoginForm() {
  const { login } = useAuth();
  const router    = useRouter();
  const [show, setShow] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginRequest>();

  const onSubmit = async (data: LoginRequest) => {
    try {
      const res = await authApi.login(data);
      const d   = res.data.data!;
      const u: AuthUser = { userId:d.userId, fullName:d.fullName, email:d.email, role:d.role as "Developer"|"Admin", token:d.token };
      login(u);
      toast.success(`Welcome back, ${d.fullName.split(" ")[0]}!`);
      router.push(d.role === "Admin" ? "/admin" : "/dashboard");
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Invalid email or password.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <label htmlFor="email" className="label">Email address</label>
        <input id="email" type="email" autoComplete="email" className="input" placeholder="you@example.com"
          {...register("email", { required:"Email is required", pattern:{ value:/\S+@\S+\.\S+/, message:"Invalid email" } })} />
        {errors.email && <p className="mt-1 text-xs text-red-500" role="alert">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="password" className="label">Password</label>
        <div className="relative">
          <input id="password" type={show?"text":"password"} autoComplete="current-password" className="input pr-11" placeholder="••••••••"
            {...register("password", { required:"Password is required" })} />
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-600" aria-label={show?"Hide password":"Show password"}>
            {show ? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
          </button>
        </div>
        {errors.password && <p className="mt-1 text-xs text-red-500" role="alert">{errors.password.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full mt-2">
        {isSubmitting ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"/> : <LogIn className="h-4 w-4"/>}
        {isSubmitting ? "Signing in…" : "Sign In"}
      </button>
      <p className="text-center text-sm text-ink-500 pt-2">
        No account?{" "}
        <Link href="/auth/signup" className="font-semibold text-brand-600 hover:text-brand-700">Create one free</Link>
      </p>
    </form>
  );
}
