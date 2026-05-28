"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, FileCheck, CheckCircle, Clock, ArrowRight, Shield } from "lucide-react";
import { adminApi } from "@/lib/api";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, PageLoader, StatusBadge } from "@/components/ui/index";
import { formatDate } from "@/lib/utils";
import type { DeveloperListItem, ProjectResponse } from "@/types";

export default function AdminPage() {
  const [devs,     setDevs]     = useState<DeveloperListItem[]>([]);
  const [projects, setProjects] = useState<ProjectResponse[]>([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([adminApi.getDevelopers(), adminApi.getProjects()])
      .then(([d,p]) => { setDevs(d.data.data??[]); setProjects(p.data.data??[]); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <AppLayout><PageLoader /></AppLayout>;

  const stats = [
    { label:"Total Developers",  value:devs.length,                                          icon:Users,       color:"bg-blue-50 text-blue-600" },
    { label:"Active Developers", value:devs.filter(d=>d.isActive).length,                    icon:CheckCircle, color:"bg-emerald-50 text-emerald-600" },
    { label:"Pending Projects",  value:projects.filter(p=>p.status==="Pending").length,       icon:Clock,       color:"bg-amber-50 text-amber-600" },
    { label:"Approved Projects", value:projects.filter(p=>p.status==="Approved").length,      icon:FileCheck,   color:"bg-emerald-50 text-emerald-600" },
  ];

  return (
    <AppLayout>
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-amber-50 border border-amber-100 p-3"><Shield className="h-5 w-5 text-amber-600"/></div>
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-900">Admin Overview</h1>
          <p className="mt-0.5 text-sm text-ink-500">Platform management and moderation</p>
        </div>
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

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display font-semibold text-ink-900 flex items-center gap-2"><Clock className="h-4 w-4 text-amber-500"/>Pending Projects</h2>
            <Link href="/admin/projects" className="text-xs font-semibold text-brand-600 flex items-center gap-1">View all<ArrowRight className="h-3 w-3"/></Link>
          </div>
          {projects.filter(p=>p.status==="Pending").length===0 ? (
            <p className="py-8 text-center text-sm text-ink-400">All clear — no pending projects</p>
          ) : (
            <div className="space-y-2.5">
              {projects.filter(p=>p.status==="Pending").slice(0,5).map(p=>(
                <div key={p.id} className="flex items-center justify-between rounded-2xl border border-ink-100 p-3.5">
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{p.title}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{formatDate(p.submittedAt)}</p>
                  </div>
                  <Link href="/admin/projects" className="btn-secondary text-xs px-3 py-1.5">Review</Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display font-semibold text-ink-900 flex items-center gap-2"><Users className="h-4 w-4 text-brand-500"/>Recent Developers</h2>
            <Link href="/admin/developers" className="text-xs font-semibold text-brand-600 flex items-center gap-1">View all<ArrowRight className="h-3 w-3"/></Link>
          </div>
          <div className="space-y-2.5">
            {devs.slice(0,5).map(dev=>(
              <div key={dev.userId} className="flex items-center gap-3 rounded-2xl border border-ink-100 p-3">
                <Avatar name={dev.fullName} src={dev.profilePhotoUrl} size="sm"/>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink-900">{dev.fullName}</p>
                  <p className="truncate text-xs text-ink-400">{dev.primarySkill}</p>
                </div>
                <StatusBadge status={dev.verificationStatus}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
