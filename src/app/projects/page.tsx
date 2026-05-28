"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FolderGit2, Plus, ExternalLink, Github, Clock } from "lucide-react";
import { projectApi } from "@/lib/api";
import { AppLayout } from "@/components/layout/AppLayout";
import { EmptyState, PageLoader, SkillTag, StatusBadge } from "@/components/ui/index";
import { formatDate } from "@/lib/utils";
import type { ProjectResponse } from "@/types";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectResponse[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [filter,   setFilter]   = useState("All");

  useEffect(() => {
    projectApi.getMyProjects().then(r=>setProjects(r.data.data??[])).finally(()=>setLoading(false));
  }, []);

  const filters = ["All","Pending","Approved","Rejected"];
  const shown   = filter==="All" ? projects : projects.filter(p=>p.status===filter);

  if (loading) return <AppLayout><PageLoader /></AppLayout>;

  return (
    <AppLayout>
      <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-900">My Projects</h1>
          <p className="mt-1 text-sm text-ink-500">{projects.length} project{projects.length!==1?"s":""} submitted</p>
        </div>
        <Link href="/projects/new" className="btn-primary"><Plus className="h-4 w-4"/> Submit Project</Link>
      </div>

      <div className="mb-6 flex gap-2 flex-wrap">
        {filters.map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            className={`rounded-2xl px-4 py-2 text-sm font-semibold transition-colors ${filter===f?"bg-brand-600 text-white shadow-sm shadow-brand-600/25":"bg-white border border-ink-200 text-ink-600 hover:bg-ink-50"}`}>
            {f} <span className="ml-1 opacity-60 text-xs">{f==="All"?projects.length:projects.filter(p=>p.status===f).length}</span>
          </button>
        ))}
      </div>

      {shown.length===0 ? (
        <EmptyState icon={<FolderGit2 className="h-10 w-10"/>} title="No projects" description="Submit your first project to start building your verified portfolio." action={<Link href="/projects/new" className="btn-primary">Submit a project</Link>}/>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(p=>(
            <article key={p.id} className="card-hover p-6 flex flex-col">
              <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="font-display font-semibold text-ink-900 leading-tight">{p.title}</h3>
                <StatusBadge status={p.status}/>
              </div>
              <p className="mb-3 text-xs text-ink-500 line-clamp-2 flex-1 leading-relaxed">{p.description}</p>
              <div className="mb-4 flex flex-wrap gap-1.5">
                {p.techStack.slice(0,4).map(t=><SkillTag key={t} label={t}/>)}
                {p.techStack.length>4&&<span className="text-xs text-ink-400">+{p.techStack.length-4}</span>}
              </div>
              {p.rejectionReason&&<p className="mb-3 rounded-2xl bg-red-50 border border-red-100 px-3 py-2 text-xs text-red-600"><strong>Rejection reason:</strong> {p.rejectionReason}</p>}
              <div className="mt-auto flex items-center justify-between border-t border-ink-100 pt-3">
                <div className="flex items-center gap-1 text-xs text-ink-400"><Clock className="h-3 w-3"/>{formatDate(p.submittedAt)}</div>
                <div className="flex gap-1">
                  <a href={p.gitHubUrl} target="_blank" rel="noreferrer" className="rounded-xl p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-700 transition-colors" aria-label="GitHub"><Github className="h-4 w-4"/></a>
                  {p.liveDemoUrl&&<a href={p.liveDemoUrl} target="_blank" rel="noreferrer" className="rounded-xl p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-700 transition-colors" aria-label="Live demo"><ExternalLink className="h-4 w-4"/></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
