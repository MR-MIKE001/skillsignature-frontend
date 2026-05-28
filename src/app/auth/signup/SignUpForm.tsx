"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { useState } from "react";
import { authApi } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import type { AuthUser, SignUpRequest } from "@/types";

const SKILLS   = ["Backend Development","Frontend Development","Full Stack","Mobile Development","DevOps / Cloud","UI/UX Design","Data Science","Machine Learning","Cybersecurity","Other"];
const COUNTRIES= ["Nigeria","Ghana","Kenya","South Africa","Egypt","Ethiopia","Tanzania","Uganda","Cameroon","United Kingdom","United States","Canada","Germany","France","India","Australia","Brazil","Other"];

export function SignUpForm() {
  const { login } = useAuth();
  const router    = useRouter();
  const [show, setShow] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpRequest>();

  const onSubmit = async (data: SignUpRequest) => {
    try {
      const res = await authApi.signUp(data);
      const d   = res.data.data!;
      const u: AuthUser = { userId:d.userId, fullName:d.fullName, email:d.email, role:d.role as "Developer"|"Admin", token:d.token };
      login(u);
      toast.success("Account created! Welcome to SkillSignature 🎉");
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Sign up failed. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <label htmlFor="fullName" className="label">Full name</label>
        <input id="fullName" className="input" placeholder="John Doe" autoComplete="name"
          {...register("fullName",{ required:"Full name is required", minLength:{value:2,message:"Min 2 characters"} })} />
        {errors.fullName && <p className="mt-1 text-xs text-red-500" role="alert">{errors.fullName.message}</p>}
      </div>
      <div>
        <label htmlFor="reg-email" className="label">Email address</label>
        <input id="reg-email" type="email" autoComplete="email" className="input" placeholder="you@example.com"
          {...register("email",{ required:"Email is required", pattern:{value:/\S+@\S+\.\S+/,message:"Invalid email"} })} />
        {errors.email && <p className="mt-1 text-xs text-red-500" role="alert">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="reg-password" className="label">Password</label>
        <div className="relative">
          <input id="reg-password" type={show?"text":"password"} autoComplete="new-password" className="input pr-11" placeholder="Min 8 chars, include a number"
            {...register("password",{ required:"Password is required", minLength:{value:8,message:"Min 8 characters"}, pattern:{value:/[0-9]/,message:"Must contain at least one number"} })} />
          <button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-600" aria-label={show?"Hide":"Show"}>
            {show?<EyeOff className="h-4 w-4"/>:<Eye className="h-4 w-4"/>}
          </button>
        </div>
        {errors.password && <p className="mt-1 text-xs text-red-500" role="alert">{errors.password.message}</p>}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="country" className="label">Country</label>
          <select id="country" className="input" {...register("country",{required:"Country required"})}>
            <option value="">Select…</option>
            {COUNTRIES.map(c=><option key={c} value={c}>{c}</option>)}
          </select>
          {errors.country && <p className="mt-1 text-xs text-red-500" role="alert">{errors.country.message}</p>}
        </div>
        <div>
          <label htmlFor="primarySkill" className="label">Primary skill</label>
          <select id="primarySkill" className="input" {...register("primarySkill",{required:"Skill required"})}>
            <option value="">Select…</option>
            {SKILLS.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
          {errors.primarySkill && <p className="mt-1 text-xs text-red-500" role="alert">{errors.primarySkill.message}</p>}
        </div>
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full mt-2">
        {isSubmitting?<span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"/>:<UserPlus className="h-4 w-4"/>}
        {isSubmitting?"Creating account…":"Create Free Account"}
      </button>
      <p className="text-center text-xs text-ink-400 pt-1">
        By signing up you agree to our{" "}
        <a href="#" className="underline hover:text-ink-600">Terms</a> and{" "}
        <a href="#" className="underline hover:text-ink-600">Privacy Policy</a>.
      </p>
      <p className="text-center text-sm text-ink-500">
        Already have an account?{" "}
        <Link href="/auth/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link>
      </p>
    </form>
  );
}
