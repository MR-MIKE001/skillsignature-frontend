"use client";
import { useEffect, useState } from "react";
import { Github, ExternalLink, CheckCircle, XCircle, Clock } from "lucide-react";
import { adminApi } from "@/lib/api";
import { AppLayout } from "@/components/layout/AppLayout";
import { EmptyState, Modal, PageLoader, SkillTag, StatusBadge } from "@/components/ui/index";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import type { ProjectResponse } from "@/types";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectResponse[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [filter,   setFilter]   = useState("Pending");
  const [selected, setSelected] = useState<ProjectResponse|null>(null);
  const [modal,    setModal]    = useState(false);
  const [reason,   setReason]   = useState("");
  const [action,   setAction]   = useState<"Approved"|"Rejected">("Approved");

  useEffect(() => {
    adminApi.getProjects().then(r=>setProjects(r.data.data??[])).finally(()=>setLoading(false));
  }, []);

  const shown  = filter==="All" ? projects : projects.filter(p=>p.status===filter);
  const tabs   = ["All","Pending","Approved","Rejected"];

  const openModal = (p: ProjectResponse, a: "Approved"|"Rejected") => {
    setSelected(p); setAction(a); setReason(""); setModal(true);
  };

  const submit = async () => {
    if(!selected) return;
    if(action==="Rejected"&&!reason.trim()) { toast.error("Provide a rejection reason."); return; }
    try {
      await adminApi.reviewProject(selected.id, { status:action, rejectionReason:action==="Rejected"?reason:null });
      setProjects(projects.map(p=>p.id===selected.id?{...p,status:action,rejectionReason:reason||null}:p));
      toast.success(`Project ${action.toLowerCase()} successfully.`);
      setModal(false);
    } catch { toast.error("Failed to update project."); }
  };

  if (loading) return <AppLayout><PageLoader /></AppLayout>;

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-ink-900">Project Reviews</h1>
        <p className="mt-1 text-sm text-ink-500">Review and moderate developer project submissions</p>
      </div>

      <div className="mb-6 flex gap-2 flex-wrap">
        {tabs.map(t=>(
          <button key={t} onClick={()=>setFilter(t)}
            className={`rounded-2xl px-4 py-2 text-sm font-semibold transition-colors ${filter===t?"bg-brand-600 text-white shadow-sm shadow-brand-600/20":"bg-white border border-ink-200 text-ink-600 hover:bg-ink-50"}`}>
            {t} <span className="ml-1 opacity-60 text-xs">{t==="All"?projects.length:projects.filter(p=>p.status===t).length}</span>
          </button>
        ))}
      </div>

      {shown.length===0 ? (
        <EmptyState icon={<Clock className="h-10 w-10"/>} title="No projects" description={`No ${filter.toLowerCase()} projects to review.`}/>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(p=>(
            <article key={p.id} className="card p-6 flex flex-col">
              <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="font-display font-semibold text-ink-900 leading-tight">{p.title}</h3>
                <StatusBadge status={p.status}/>
              </div>
              <p className="mb-3 text-xs text-ink-500 line-clamp-3 flex-1 leading-relaxed">{p.description}</p>
              <div className="mb-4 flex flex-wrap gap-1.5">
                {p.techStack.map(t=><SkillTag key={t} label={t}/>)}
              </div>
              {p.rejectionReason&&<p className="mb-3 rounded-2xl bg-red-50 border border-red-100 px-3 py-2 text-xs text-red-600"><strong>Reason:</strong> {p.rejectionReason}</p>}
              <div className="mt-auto space-y-3 border-t border-ink-100 pt-3">
                <div className="flex items-center justify-between text-xs text-ink-400">
                  <span>{formatDate(p.submittedAt)}</span>
                  <div className="flex gap-1">
                    <a href={p.gitHubUrl} target="_blank" rel="noreferrer" className="rounded-lg p-1 hover:bg-ink-100 transition-colors" aria-label="GitHub"><Github className="h-3.5 w-3.5"/></a>
                    {p.liveDemoUrl&&<a href={p.liveDemoUrl} target="_blank" rel="noreferrer" className="rounded-lg p-1 hover:bg-ink-100 transition-colors" aria-label="Live demo"><ExternalLink className="h-3.5 w-3.5"/></a>}
                  </div>
                </div>
                {p.status==="Pending"&&(
                  <div className="flex gap-2">
                    <button onClick={()=>openModal(p,"Approved")} className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-50 border border-emerald-200 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors">
                      <CheckCircle className="h-3.5 w-3.5"/>Approve
                    </button>
                    <button onClick={()=>openModal(p,"Rejected")} className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl bg-red-50 border border-red-200 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors">
                      <XCircle className="h-3.5 w-3.5"/>Reject
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal open={modal} onClose={()=>setModal(false)} title={`${action} Project`}>
        <p className="mb-4 text-sm text-ink-500">
          {action==="Approved"?`Approve "${selected?.title}"? It will appear on their public profile.`:`Reject "${selected?.title}"? Please provide a reason for the developer.`}
        </p>
        {action==="Rejected"&&(
          <div className="mb-5">
            <label className="label">Rejection reason *</label>
            <textarea className="input min-h-[90px] resize-none" placeholder="Explain why this project was rejected…" value={reason} onChange={e=>setReason(e.target.value)}/>
          </div>
        )}
        <div className="flex gap-3">
          <button onClick={()=>setModal(false)} className="btn-secondary flex-1">Cancel</button>
          <button onClick={submit} className={action==="Approved"?"btn-primary flex-1":"btn-danger flex-1"}>
            {action==="Approved"?<CheckCircle className="h-4 w-4"/>:<XCircle className="h-4 w-4"/>}
            Confirm {action}
          </button>
        </div>
      </Modal>
    </AppLayout>
  );
}
