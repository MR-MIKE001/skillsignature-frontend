"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FolderGit2, CheckCircle, Clock, XCircle, ArrowRight, Plus, Star, TrendingUp } from "lucide-react";
import { profileApi, projectApi } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, PageLoader, SkillTag, StatusBadge } from "@/components/ui/index";
import type { ProfileResponse, ProjectResponse } from "@/types";

export default function DashboardPage() {
  const { user }    = useAuth();
  const [profile,   setProfile]  = useState<ProfileResponse|null>(null);
  const [projects,  setProjects] = useState<ProjectResponse[]>([]);
  const [loading,   setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([profileApi.getMyProfile(), projectApi.getMyProjects()])
      .then(([p, pr]) => { setProfile(p.data.data); setProjects(pr.data.data??[]); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <AppLayout><PageLoader /></AppLayout>;

  const stats = [
    { label:"Total Projects",  value:projects.length,                                         icon:FolderGit2,  color:"bg-blue-50 text-blue-600" },
    { label:"Approved",        value:projects.filter(p=>p.status==="Approved").length,         icon:CheckCircle, color:"bg-emerald-50 text-emerald-600" },
    { label:"Pending Review",  value:projects.filter(p=>p.status==="Pending").length,          icon:Clock,       color:"bg-amber-50 text-amber-600" },
    { label:"Rejected",        value:projects.filter(p=>p.status==="Rejected").length,         icon:XCircle,     color:"bg-red-50 text-red-600" },
  ];

  const completion = [
    { label:"Bio",       done:!!profile?.bio },
    { label:"Location",  done:!!profile?.location },
    { label:"GitHub",    done:!!profile?.gitHubLink },
    { label:"LinkedIn",  done:!!profile?.linkedInLink },
    { label:"Portfolio", done:!!profile?.portfolioUrl },
    { label:"Photo",     done:!!profile?.profilePhotoUrl },
  ];
  const pct = Math.round((completion.filter(c=>c.done).length / completion.length) * 100);

  return (
    <AppLayout>
      <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={user?.fullName??""} src={profile?.profilePhotoUrl} size="lg" />
          <div>
            <h1 className="font-display text-2xl font-bold text-ink-900">Welcome back, {user?.fullName?.split(" ")[0]} 👋</h1>
            <div className="mt-1.5 flex items-center gap-2 flex-wrap">
              <StatusBadge status={profile?.verificationStatus??"Unverified"} />
              {profile?.primarySkill && <span className="badge-unverified">{profile.primarySkill}</span>}
            </div>
          </div>
        </div>
        <Link href="/projects/new" className="btn-primary"><Plus className="h-4 w-4"/> Submit Project</Link>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon:Icon, color }) => (
          <div key={label} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`rounded-2xl p-2.5 ${color}`}><Icon className="h-4 w-4"/></div>
              <span className="text-2xl font-display font-bold text-ink-900">{value}</span>
            </div>
            <p className="text-xs font-medium text-ink-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6">
          <h2 className="mb-4 font-display font-semibold text-ink-900 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-brand-500"/> Profile Completeness
          </h2>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-ink-500 text-xs">Progress</span>
              <span className="font-bold text-brand-600">{pct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-ink-100 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all" style={{ width:`${pct}%` }} />
            </div>
          </div>
          <div className="space-y-2.5">
            {completion.map(({ label, done }) => (
              <div key={label} className="flex items-center justify-between text-sm">
                <span className="text-ink-600">{label}</span>
                <span className={done ? "text-emerald-600 font-bold" : "text-ink-300"}>
                  {done ? "✓" : "○"}
                </span>
              </div>
            ))}
          </div>
          <Link href="/profile" className="btn-secondary mt-4 w-full text-xs">
            Complete Profile <ArrowRight className="h-3 w-3"/>
          </Link>
        </div>

        <div className="card p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display font-semibold text-ink-900">Recent Projects</h2>
            <Link href="/projects" className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3"/>
            </Link>
          </div>
          {projects.length === 0 ? (
            <div className="py-10 text-center">
              <FolderGit2 className="mx-auto mb-3 h-10 w-10 text-ink-200"/>
              <p className="text-sm font-medium text-ink-500 mb-4">No projects yet</p>
              <Link href="/projects/new" className="btn-primary text-sm">Submit your first project</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.slice(0,4).map(p => (
                <div key={p.id} className="flex items-start justify-between rounded-2xl border border-ink-100 p-3.5 hover:bg-ink-50 transition-colors">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink-900">{p.title}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {p.techStack.slice(0,3).map(t=><SkillTag key={t} label={t}/>)}
                    </div>
                  </div>
                  <StatusBadge status={p.status}/>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {(profile?.otherSkills?.length ?? 0) > 0 && (
        <div className="card mt-6 p-6">
          <h2 className="mb-3 font-display font-semibold text-ink-900 flex items-center gap-2">
            <Star className="h-4 w-4 text-amber-500"/> Your Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {profile?.primarySkill && <SkillTag label={profile.primarySkill}/>}
            {profile?.otherSkills?.map(s=><SkillTag key={s} label={s}/>)}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
