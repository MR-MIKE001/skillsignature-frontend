"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Plus, X, Send, ArrowLeft } from "lucide-react";
import { projectApi } from "@/lib/api";
import { AppLayout } from "@/components/layout/AppLayout";
import type { CreateProjectRequest } from "@/types";

const TECH = ["React","Vue","Angular","Next.js","TypeScript","JavaScript","Node.js","C#",".NET 8","Python","Django","Go","PostgreSQL","MySQL","MongoDB","Docker","AWS","Azure","Flutter","React Native","Tailwind CSS","GraphQL","Rust","Redis","Kubernetes"];

export default function NewProjectPage() {
  const router = useRouter();
  const [stack, setStack] = useState<string[]>([]);
  const [stackInput, setStackInput] = useState("");
  const { register, handleSubmit, formState:{ errors, isSubmitting } } = useForm<CreateProjectRequest>();

  const addTech = (t: string) => { if(t&&!stack.includes(t)) setStack([...stack,t]); setStackInput(""); };

  const onSubmit = async (data: CreateProjectRequest) => {
    if(!stack.length) { toast.error("Add at least one tech stack item."); return; }
    try {
      await projectApi.create({ ...data, techStack:stack, liveDemoUrl:data.liveDemoUrl||null });
      toast.success("Project submitted for review! 🚀");
      router.push("/projects");
    } catch (err: any) { toast.error(err.response?.data?.message??"Submission failed."); }
  };

  return (
    <AppLayout>
      <div className="mb-8">
        <button onClick={()=>router.back()} className="btn-ghost mb-4 -ml-2 text-sm"><ArrowLeft className="h-4 w-4"/>Back</button>
        <h1 className="font-display text-2xl font-bold text-ink-900">Submit a Project</h1>
        <p className="mt-1 text-sm text-ink-500">Share your work for admin review and get it added to your verified portfolio</p>
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="title" className="label">Project Title *</label>
              <input id="title" className="input" placeholder="e.g. SkillSignature API" {...register("title",{required:"Title is required",maxLength:{value:80,message:"Max 80 characters"}})}/>
              {errors.title&&<p className="mt-1 text-xs text-red-500">{errors.title.message}</p>}
            </div>
            <div>
              <label htmlFor="description" className="label">Description *</label>
              <textarea id="description" className="input min-h-[110px] resize-none" placeholder="What does it do? What's interesting about it? (min 20 characters)" {...register("description",{required:"Description required",minLength:{value:20,message:"Min 20 characters"},maxLength:{value:500,message:"Max 500 characters"}})}/>
              {errors.description&&<p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}
            </div>
            <div>
              <label htmlFor="gitHubUrl" className="label">GitHub URL *</label>
              <input id="gitHubUrl" className="input" placeholder="https://github.com/username/repo" {...register("gitHubUrl",{required:"GitHub URL required",pattern:{value:/^https?:\/\/.+/,message:"Must be a valid URL"}})}/>
              {errors.gitHubUrl&&<p className="mt-1 text-xs text-red-500">{errors.gitHubUrl.message}</p>}
            </div>
            <div>
              <label htmlFor="liveDemoUrl" className="label">Live Demo URL <span className="text-ink-400 normal-case font-normal">(optional)</span></label>
              <input id="liveDemoUrl" className="input" placeholder="https://myproject.vercel.app" {...register("liveDemoUrl")}/>
            </div>
            <div>
              <label className="label">Tech Stack *</label>
              <div className="flex flex-wrap gap-2 mb-3 min-h-[36px]">
                {stack.map(t=><span key={t} className="flex items-center gap-1 rounded-xl bg-brand-50 border border-brand-100 px-3 py-1.5 text-xs font-medium text-brand-700">{t}<button type="button" onClick={()=>setStack(stack.filter(x=>x!==t))}><X className="h-3 w-3"/></button></span>)}
                {!stack.length&&<p className="text-xs text-ink-400 italic py-1">No technologies added yet</p>}
              </div>
              <div className="flex gap-2">
                <select className="input flex-1" value={stackInput} onChange={e=>setStackInput(e.target.value)}>
                  <option value="">Select technology…</option>
                  {TECH.filter(t=>!stack.includes(t)).map(t=><option key={t} value={t}>{t}</option>)}
                </select>
                <button type="button" onClick={()=>addTech(stackInput)} className="btn-secondary px-3"><Plus className="h-4 w-4"/></button>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={()=>router.back()} className="btn-secondary flex-1">Cancel</button>
              <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
                {isSubmitting?<span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"/>:<Send className="h-4 w-4"/>}
                {isSubmitting?"Submitting…":"Submit for Review"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
