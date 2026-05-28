"use client";
import { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Camera, Github, Linkedin, Globe, Plus, X, Save, Pencil } from "lucide-react";
import { profileApi } from "@/lib/api";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, PageLoader, SkillTag, StatusBadge } from "@/components/ui/index";
import type { ProfileResponse, UpdateProfileRequest } from "@/types";

const SKILL_OPTIONS = ["React","Vue","Angular","Next.js","TypeScript","JavaScript","Node.js","C#",".NET 8","Python","Django","FastAPI","Go","Rust","Java","Spring","PostgreSQL","MySQL","MongoDB","Redis","Docker","Kubernetes","AWS","Azure","GCP","GraphQL","React Native","Flutter"];

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileResponse|null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [skills,  setSkills]  = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, reset, formState:{ isSubmitting } } = useForm<UpdateProfileRequest>();

  useEffect(() => {
    profileApi.getMyProfile().then(r => {
      setProfile(r.data.data); setSkills(r.data.data?.otherSkills??[]); reset(r.data.data as any);
    }).finally(() => setLoading(false));
  }, [reset]);

  const onSubmit = async (data: UpdateProfileRequest) => {
    try {
      const res = await profileApi.updateProfile({ ...data, otherSkills:skills });
      setProfile(res.data.data); setEditing(false); toast.success("Profile updated!");
    } catch { toast.error("Update failed."); }
  };

  const uploadPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const res = await profileApi.uploadPhoto(f);
      setProfile(p => p ? {...p, profilePhotoUrl:res.data.data??null} : p);
      toast.success("Photo updated!");
    } catch { toast.error("Upload failed."); }
  };

  if (loading) return <AppLayout><PageLoader /></AppLayout>;

  return (
    <AppLayout>
      <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-900">My Profile</h1>
          <p className="mt-1 text-sm text-ink-500">Manage your developer identity and portfolio links</p>
        </div>
        <button onClick={() => setEditing(!editing)} className={editing ? "btn-secondary" : "btn-primary"}>
          {editing ? "Cancel" : <><Pencil className="h-4 w-4"/> Edit Profile</>}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-7 text-center flex flex-col items-center">
          <div className="relative mb-5">
            <Avatar name={profile?.fullName??""} src={profile?.profilePhotoUrl} size="xl"/>
            <button onClick={() => fileRef.current?.click()} className="absolute -bottom-1 -right-1 rounded-full bg-brand-600 p-2 text-white shadow-lg hover:bg-brand-700 transition-colors" aria-label="Change photo">
              <Camera className="h-3.5 w-3.5"/>
            </button>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png" className="hidden" onChange={uploadPhoto}/>
          </div>
          <h2 className="font-display font-bold text-ink-900 text-lg">{profile?.fullName}</h2>
          <p className="text-sm text-ink-500 mb-4">{profile?.email}</p>
          <div className="flex flex-wrap justify-center gap-2 mb-5">
            <StatusBadge status={profile?.verificationStatus??"Unverified"}/>
            {profile?.primarySkill && <span className="badge-unverified">{profile.primarySkill}</span>}
          </div>
          <div className="text-center mb-5">
            <span className="text-3xl font-display font-bold text-brand-600">{profile?.projectCount}</span>
            <p className="text-xs text-ink-500 mt-0.5">Projects submitted</p>
          </div>
          <div className="w-full space-y-2">
            {profile?.gitHubLink && <a href={profile.gitHubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-2xl border border-ink-200 px-4 py-2.5 text-sm text-ink-600 hover:bg-ink-50 transition-colors"><Github className="h-4 w-4"/>GitHub</a>}
            {profile?.linkedInLink && <a href={profile.linkedInLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-2xl border border-ink-200 px-4 py-2.5 text-sm text-ink-600 hover:bg-ink-50 transition-colors"><Linkedin className="h-4 w-4"/>LinkedIn</a>}
            {profile?.portfolioUrl && <a href={profile.portfolioUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-2xl border border-ink-200 px-4 py-2.5 text-sm text-ink-600 hover:bg-ink-50 transition-colors"><Globe className="h-4 w-4"/>Portfolio</a>}
          </div>
        </div>

        <div className="card p-7 lg:col-span-2">
          {editing ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div><label className="label">Bio</label><textarea className="input min-h-[90px] resize-none" placeholder="Tell developers about yourself…" {...register("bio")}/></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Location</label><input className="input" placeholder="Lagos, Nigeria" {...register("location")}/></div>
                <div><label className="label">Country</label><input className="input" placeholder="Nigeria" {...register("country")}/></div>
              </div>
              <div><label className="label">Primary Skill</label><input className="input" placeholder="Backend Development" {...register("primarySkill")}/></div>
              <div>
                <label className="label">Other Skills</label>
                <div className="flex flex-wrap gap-2 mb-2 min-h-[32px]">
                  {skills.map(s => <span key={s} className="flex items-center gap-1 rounded-xl bg-brand-50 border border-brand-100 px-3 py-1 text-xs font-medium text-brand-700">{s}<button type="button" onClick={()=>setSkills(skills.filter(x=>x!==s))}><X className="h-3 w-3"/></button></span>)}
                </div>
                <div className="flex gap-2">
                  <select className="input flex-1" value={skillInput} onChange={e=>setSkillInput(e.target.value)}>
                    <option value="">Add skill…</option>
                    {SKILL_OPTIONS.filter(s=>!skills.includes(s)).map(s=><option key={s} value={s}>{s}</option>)}
                  </select>
                  <button type="button" onClick={()=>{if(skillInput&&!skills.includes(skillInput))setSkills([...skills,skillInput]);setSkillInput("");}} className="btn-secondary px-3"><Plus className="h-4 w-4"/></button>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div><label className="label">GitHub URL</label><input className="input" placeholder="https://github.com/…" {...register("gitHubLink")}/></div>
                <div><label className="label">LinkedIn URL</label><input className="input" placeholder="https://linkedin.com/in/…" {...register("linkedInLink")}/></div>
                <div><label className="label">Portfolio URL</label><input className="input" placeholder="https://yoursite.dev" {...register("portfolioUrl")}/></div>
              </div>
              <button type="submit" disabled={isSubmitting} className="btn-primary">
                {isSubmitting?<span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"/>:<Save className="h-4 w-4"/>}
                Save Changes
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div><p className="label">Bio</p><p className="text-sm text-ink-700 leading-relaxed">{profile?.bio||<span className="text-ink-400 italic">No bio added yet</span>}</p></div>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="label">Location</p><p className="text-sm text-ink-700">{profile?.location||"—"}</p></div>
                <div><p className="label">Country</p><p className="text-sm text-ink-700">{profile?.country||"—"}</p></div>
              </div>
              <div>
                <p className="label">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {profile?.primarySkill&&<SkillTag label={profile.primarySkill}/>}
                  {profile?.otherSkills?.map(s=><SkillTag key={s} label={s}/>)}
                  {!profile?.primarySkill&&!profile?.otherSkills?.length&&<span className="text-sm text-ink-400 italic">No skills added</span>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
