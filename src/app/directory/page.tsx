"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Github, Linkedin, Globe, MapPin, FolderGit2, SlidersHorizontal } from "lucide-react";
import { directoryApi } from "@/lib/api";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, EmptyState, PageLoader, SkillTag, StatusBadge } from "@/components/ui/index";
import type { PublicProfileSummary } from "@/types";

export default function DirectoryPage() {
  const [devs,    setDevs]    = useState<PublicProfileSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState("");
  const [skill,   setSkill]   = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    directoryApi.getAll({ skill:skill||undefined, country:country||undefined })
      .then(r=>setDevs(r.data.data??[])).finally(()=>setLoading(false));
  }, [skill, country]);

  const filtered = devs.filter(d =>
    !search || d.fullName.toLowerCase().includes(search.toLowerCase()) ||
    d.bio?.toLowerCase().includes(search.toLowerCase()) ||
    d.primarySkill?.toLowerCase().includes(search.toLowerCase())
  );

  const countries = [...new Set(devs.map(d=>d.country).filter(Boolean))] as string[];
  const skills    = [...new Set(devs.map(d=>d.primarySkill).filter(Boolean))] as string[];

  if (loading) return <AppLayout><PageLoader /></AppLayout>;

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-ink-900">Developer Directory</h1>
        <p className="mt-1 text-sm text-ink-500">Discover verified developers on SkillSignature</p>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"/>
          <input className="input pl-11" placeholder="Search name, skill, or bio…" value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
        <div className="flex gap-3">
          <select className="input w-full sm:w-44" value={skill} onChange={e=>setSkill(e.target.value)}>
            <option value="">All Skills</option>
            {skills.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
          <select className="input w-full sm:w-44" value={country} onChange={e=>setCountry(e.target.value)}>
            <option value="">All Countries</option>
            {countries.map(c=><option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <p className="mb-4 text-sm text-ink-500 font-medium">{filtered.length} developer{filtered.length!==1?"s":""} found</p>

      {filtered.length===0 ? (
        <EmptyState icon={<SlidersHorizontal className="h-10 w-10"/>} title="No developers found" description="Try adjusting your search or filters."/>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(dev=>(
            <Link key={dev.userId} href={`/directory/${dev.userId}`} className="card-hover p-6 flex flex-col">
              <div className="mb-4 flex items-start gap-3">
                <Avatar name={dev.fullName} src={dev.profilePhotoUrl} size="md"/>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display font-semibold text-ink-900">{dev.fullName}</h3>
                  {dev.location&&<p className="flex items-center gap-1 text-xs text-ink-500 mt-0.5"><MapPin className="h-3 w-3"/>{dev.location}</p>}
                </div>
                <StatusBadge status={dev.verificationStatus}/>
              </div>
              {dev.bio&&<p className="mb-3 text-xs text-ink-500 line-clamp-2 leading-relaxed">{dev.bio}</p>}
              <div className="mb-4 flex flex-wrap gap-1.5">
                {dev.primarySkill&&<SkillTag label={dev.primarySkill}/>}
                {dev.otherSkills?.slice(0,2).map(s=><SkillTag key={s} label={s}/>)}
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-ink-100 pt-3">
                <div className="flex items-center gap-1 text-xs text-ink-400"><FolderGit2 className="h-3 w-3"/>{dev.projectCount} project{dev.projectCount!==1?"s":""}</div>
                <div className="flex gap-1">
                  {dev.gitHubLink&&<span className="text-ink-400"><Github className="h-3.5 w-3.5"/></span>}
                  {dev.linkedInLink&&<span className="text-ink-400"><Linkedin className="h-3.5 w-3.5"/></span>}
                  {dev.portfolioUrl&&<span className="text-ink-400"><Globe className="h-3.5 w-3.5"/></span>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
