"use client";
import { useEffect, useState } from "react";
import { Search, ShieldCheck, UserX, UserCheck, CheckCircle, XCircle, Star } from "lucide-react";
import { adminApi } from "@/lib/api";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, EmptyState, Modal, PageLoader, StatusBadge } from "@/components/ui/index";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import type { DeveloperListItem } from "@/types";

export default function AdminDevelopersPage() {
  const [devs,     setDevs]     = useState<DeveloperListItem[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [selected, setSelected] = useState<DeveloperListItem|null>(null);
  const [modal,    setModal]    = useState<"verify"|"status"|null>(null);

  useEffect(() => {
    adminApi.getDevelopers().then(r=>setDevs(r.data.data??[])).finally(()=>setLoading(false));
  }, []);

  const filtered = devs.filter(d =>
    !search || d.fullName.toLowerCase().includes(search.toLowerCase()) ||
    d.email.toLowerCase().includes(search.toLowerCase()) ||
    d.primarySkill.toLowerCase().includes(search.toLowerCase())
  );

  const verify = async (status: string) => {
    if(!selected) return;
    try {
      await adminApi.verifyDeveloper(selected.userId, { verificationStatus:status });
      setDevs(devs.map(d=>d.userId===selected.userId?{...d,verificationStatus:status}:d));
      toast.success(`Marked as ${status}`); setModal(null);
    } catch { toast.error("Failed to update verification."); }
  };

  const toggleStatus = async () => {
    if(!selected) return;
    try {
      const next = !selected.isActive;
      await adminApi.updateStatus(selected.userId, { isActive:next });
      setDevs(devs.map(d=>d.userId===selected.userId?{...d,isActive:next}:d));
      toast.success(`Developer ${next?"activated":"suspended"}`); setModal(null);
    } catch { toast.error("Failed to update status."); }
  };

  if (loading) return <AppLayout><PageLoader /></AppLayout>;

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-ink-900">Developers</h1>
        <p className="mt-1 text-sm text-ink-500">{devs.length} registered developer{devs.length!==1?"s":""}</p>
      </div>

      <div className="mb-6 relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"/>
        <input className="input pl-11" placeholder="Search by name, email, or skill…" value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>

      {filtered.length===0 ? <EmptyState icon={<Search className="h-10 w-10"/>} title="No developers found"/> : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" role="table">
              <thead className="border-b border-ink-100 bg-ink-50/50">
                <tr>
                  {["Developer","Skill","Verification","Status","Joined","Actions"].map(h=>(
                    <th key={h} className="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-ink-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-50">
                {filtered.map(dev=>(
                  <tr key={dev.userId} className="hover:bg-ink-50/50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={dev.fullName} src={dev.profilePhotoUrl} size="sm"/>
                        <div>
                          <p className="font-semibold text-ink-900">{dev.fullName}</p>
                          <p className="text-xs text-ink-400">{dev.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-ink-600">{dev.primarySkill}</td>
                    <td className="px-4 py-3.5"><StatusBadge status={dev.verificationStatus}/></td>
                    <td className="px-4 py-3.5">
                      <span className={`badge ${dev.isActive?"badge-approved":"badge-rejected"}`}>
                        {dev.isActive?"Active":"Suspended"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ink-400">{formatDate(dev.createdAt)}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex gap-2">
                        <button onClick={()=>{setSelected(dev);setModal("verify");}} className="rounded-xl border border-ink-200 p-1.5 text-ink-500 hover:bg-ink-100 transition-colors" title="Verify"><ShieldCheck className="h-3.5 w-3.5"/></button>
                        <button onClick={()=>{setSelected(dev);setModal("status");}} className="rounded-xl border border-ink-200 p-1.5 text-ink-500 hover:bg-ink-100 transition-colors" title={dev.isActive?"Suspend":"Activate"}>{dev.isActive?<UserX className="h-3.5 w-3.5"/>:<UserCheck className="h-3.5 w-3.5"/>}</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={modal==="verify"} onClose={()=>setModal(null)} title={`Set verification — ${selected?.fullName}`}>
        <p className="mb-5 text-sm text-ink-500">Choose the verification level for this developer.</p>
        <div className="grid grid-cols-3 gap-3">
          {[{v:"Unverified",icon:XCircle,color:"text-ink-400"},{v:"Verified",icon:CheckCircle,color:"text-emerald-600"},{v:"TopDeveloper",icon:Star,color:"text-amber-500"}].map(({v,icon:Icon,color})=>(
            <button key={v} onClick={()=>verify(v)} className={`flex flex-col items-center gap-2.5 rounded-2xl border-2 p-5 transition-all hover:border-brand-500 ${selected?.verificationStatus===v?"border-brand-500 bg-brand-50":"border-ink-100"}`}>
              <Icon className={`h-6 w-6 ${color}`}/>
              <span className="text-xs font-bold text-ink-700">{v==="TopDeveloper"?"Top Dev":v}</span>
            </button>
          ))}
        </div>
        <button onClick={()=>setModal(null)} className="btn-secondary mt-4 w-full">Cancel</button>
      </Modal>

      <Modal open={modal==="status"} onClose={()=>setModal(null)} title={selected?.isActive?"Suspend Developer":"Activate Developer"}>
        <p className="mb-5 text-sm text-ink-500">
          {selected?.isActive?`Suspend ${selected?.fullName}? They won't be able to log in.`:`Reactivate ${selected?.fullName}'s account?`}
        </p>
        <div className="flex gap-3">
          <button onClick={()=>setModal(null)} className="btn-secondary flex-1">Cancel</button>
          <button onClick={toggleStatus} className={selected?.isActive?"btn-danger flex-1":"btn-primary flex-1"}>
            {selected?.isActive?"Suspend Account":"Activate Account"}
          </button>
        </div>
      </Modal>
    </AppLayout>
  );
}
