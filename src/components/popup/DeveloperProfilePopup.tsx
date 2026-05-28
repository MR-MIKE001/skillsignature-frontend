"use client";
import { useEffect, useState } from "react";
import {
  X, Github, Linkedin, Globe, MapPin, Mail,
  FolderGit2, CheckCircle, Star, Shield, Clock,
  UserX, UserCheck, ExternalLink,
} from "lucide-react";
import { adminApi } from "@/lib/api";
import { directoryApi } from "@/lib/api";
import { cn, formatDate, statusBadgeClass } from "@/lib/utils";
import { Avatar, SkillTag, StatusBadge, Spinner } from "@/components/ui/index";
import toast from "react-hot-toast";
import type { DeveloperListItem, ProfileResponse } from "@/types";

// ── Types ─────────────────────────────────────────────────────────────────────
interface DeveloperProfilePopupProps {
  developer: DeveloperListItem | null;
  onClose: () => void;
  onUpdated?: (updated: DeveloperListItem) => void;
}

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon: Icon, color }: {
  label: string; value: string | number; icon: React.ElementType; color: string;
}) {
  return (
    <div className={`rounded-2xl border p-4 ${color}`}>
      <div className="flex items-center gap-2 mb-1">
        <Icon className="h-4 w-4 opacity-70" />
        <span className="text-xs font-semibold uppercase tracking-wider opacity-70">{label}</span>
      </div>
      <p className="text-2xl font-display font-bold">{value}</p>
    </div>
  );
}

// ── Link row ──────────────────────────────────────────────────────────────────
function LinkRow({ href, icon: Icon, label }: {
  href: string; icon: React.ElementType; label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-2xl border border-ink-100 px-4 py-2.5 text-sm font-medium text-ink-600 hover:bg-ink-50 hover:border-ink-200 hover:text-ink-900 transition-all group"
    >
      <Icon className="h-4 w-4 text-ink-400 group-hover:text-brand-500 transition-colors" />
      <span className="flex-1 truncate">{label}</span>
      <ExternalLink className="h-3 w-3 text-ink-300 group-hover:text-brand-400 transition-colors" />
    </a>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export function DeveloperProfilePopup({
  developer,
  onClose,
  onUpdated,
}: DeveloperProfilePopupProps) {
  const [profile,      setProfile]      = useState<ProfileResponse | null>(null);
  const [loading,      setLoading]      = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Fetch full profile when developer changes
  useEffect(() => {
    if (!developer) return;
    setProfile(null);
    setLoading(true);
    directoryApi
      .getById(developer.userId)
      .then((r) => setProfile(r.data.data))
      .catch(() => toast.error("Failed to load developer profile."))
      .finally(() => setLoading(false));
  }, [developer?.userId]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll while open
  useEffect(() => {
    if (developer) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [developer]);

  const handleVerify = async (status: string) => {
    if (!developer) return;
    setActionLoading(true);
    try {
      await adminApi.verifyDeveloper(developer.userId, { verificationStatus: status });
      toast.success(`Developer marked as ${status}`);
      onUpdated?.({ ...developer, verificationStatus: status });
    } catch {
      toast.error("Failed to update verification.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleStatus = async () => {
    if (!developer) return;
    setActionLoading(true);
    const next = !developer.isActive;
    try {
      await adminApi.updateStatus(developer.userId, { isActive: next });
      toast.success(`Developer ${next ? "activated" : "suspended"}`);
      onUpdated?.({ ...developer, isActive: next });
    } catch {
      toast.error("Failed to update status.");
    } finally {
      setActionLoading(false);
    }
  };

  if (!developer) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-950/60 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-ink-100 bg-white shadow-2xl shadow-ink-900/20 animate-fade-up"
        role="dialog"
        aria-modal="true"
        aria-label={`${developer.fullName}'s profile`}
      >
        {/* ── Header ── */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink-100 bg-white/95 backdrop-blur-sm px-6 py-4">
          <p className="text-xs font-bold uppercase tracking-widest text-ink-400">
            Developer Profile
          </p>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-ink-400 hover:bg-ink-100 hover:text-ink-700 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Spinner size="lg" />
          </div>
        ) : (
          <div className="p-6 space-y-6">

            {/* ── Identity ── */}
            <div className="flex items-start gap-4">
              <Avatar
                name={developer.fullName}
                src={profile?.profilePhotoUrl}
                size="xl"
              />
              <div className="flex-1 min-w-0">
                <h2 className="font-display text-2xl font-bold text-ink-900 leading-tight">
                  {developer.fullName}
                </h2>
                <div className="flex items-center gap-1.5 mt-1 text-sm text-ink-500">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{developer.email}</span>
                </div>
                {profile?.location && (
                  <div className="flex items-center gap-1.5 mt-0.5 text-sm text-ink-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{profile.location}</span>
                    {profile.country && (
                      <span className="text-ink-400">· {profile.country}</span>
                    )}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <StatusBadge status={developer.verificationStatus} />
                  <span
                    className={cn(
                      "badge",
                      developer.isActive
                        ? "text-emerald-700 bg-emerald-50 border-emerald-200"
                        : "text-red-700 bg-red-50 border-red-200"
                    )}
                  >
                    {developer.isActive ? "Active" : "Suspended"}
                  </span>
                  <span className="text-xs text-ink-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Joined {formatDate(developer.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* ── Stats ── */}
            <div className="grid grid-cols-3 gap-3">
              <StatCard
                label="Projects"
                value={profile?.projectCount ?? "—"}
                icon={FolderGit2}
                color="border-brand-100 bg-brand-50 text-brand-700"
              />
              <StatCard
                label="Status"
                value={developer.verificationStatus === "TopDeveloper" ? "Top Dev" : developer.verificationStatus}
                icon={Star}
                color="border-amber-100 bg-amber-50 text-amber-700"
              />
              <StatCard
                label="Account"
                value={developer.isActive ? "Active" : "Suspended"}
                icon={Shield}
                color={developer.isActive
                  ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                  : "border-red-100 bg-red-50 text-red-700"
                }
              />
            </div>

            {/* ── Bio ── */}
            {profile?.bio && (
              <div>
                <p className="label mb-2">Bio</p>
                <p className="text-sm text-ink-600 leading-relaxed rounded-2xl bg-ink-50 border border-ink-100 px-4 py-3">
                  {profile.bio}
                </p>
              </div>
            )}

            {/* ── Skills ── */}
            {(profile?.primarySkill || (profile?.otherSkills?.length ?? 0) > 0) && (
              <div>
                <p className="label mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {profile?.primarySkill && (
                    <span className="skill-tag font-semibold ring-1 ring-brand-200">
                      {profile.primarySkill}
                    </span>
                  )}
                  {profile?.otherSkills?.map((s) => (
                    <SkillTag key={s} label={s} />
                  ))}
                </div>
              </div>
            )}

            {/* ── Links ── */}
            {(profile?.gitHubLink || profile?.linkedInLink || profile?.portfolioUrl) && (
              <div>
                <p className="label mb-2">Links</p>
                <div className="space-y-2">
                  {profile?.gitHubLink && (
                    <LinkRow href={profile.gitHubLink} icon={Github} label={profile.gitHubLink} />
                  )}
                  {profile?.linkedInLink && (
                    <LinkRow href={profile.linkedInLink} icon={Linkedin} label={profile.linkedInLink} />
                  )}
                  {profile?.portfolioUrl && (
                    <LinkRow href={profile.portfolioUrl} icon={Globe} label={profile.portfolioUrl} />
                  )}
                </div>
              </div>
            )}

            {/* ── Admin Actions ── */}
            <div className="rounded-2xl border border-ink-100 bg-ink-50/50 p-4">
              <p className="label mb-3">Admin Actions</p>

              {/* Verification */}
              <div className="mb-4">
                <p className="text-xs font-medium text-ink-500 mb-2">Set Verification Status</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { v: "Unverified",   icon: X,             color: "border-ink-200 hover:border-ink-400 text-ink-600" },
                    { v: "Verified",     icon: CheckCircle,   color: "border-emerald-200 hover:border-emerald-400 text-emerald-700" },
                    { v: "TopDeveloper", icon: Star,          color: "border-amber-200 hover:border-amber-400 text-amber-700" },
                  ].map(({ v, icon: Icon, color }) => (
                    <button
                      key={v}
                      onClick={() => handleVerify(v)}
                      disabled={actionLoading || developer.verificationStatus === v}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-semibold transition-all disabled:opacity-40",
                        color,
                        developer.verificationStatus === v
                          ? "opacity-100 ring-2 ring-offset-1 ring-brand-400"
                          : ""
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {v === "TopDeveloper" ? "Top Dev" : v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Suspend / Activate */}
              <button
                onClick={handleToggleStatus}
                disabled={actionLoading}
                className={cn(
                  "w-full flex items-center justify-center gap-2 rounded-2xl py-2.5 text-sm font-semibold transition-all disabled:opacity-50",
                  developer.isActive
                    ? "bg-red-50 border border-red-200 text-red-700 hover:bg-red-100"
                    : "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                )}
              >
                {actionLoading ? (
                  <Spinner size="sm" />
                ) : developer.isActive ? (
                  <><UserX className="h-4 w-4" /> Suspend Account</>
                ) : (
                  <><UserCheck className="h-4 w-4" /> Activate Account</>
                )}
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}