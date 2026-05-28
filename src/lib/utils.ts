import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...i: ClassValue[]) => twMerge(clsx(i));

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric" });

export const getInitials = (name: string) =>
  name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);

export const statusBadgeClass = (s: string) => {
  switch (s.toLowerCase()) {
    case "verified":     return "badge-verified";
    case "topdeveloper": return "badge-top";
    case "approved":     return "badge-approved";
    case "rejected":     return "badge-rejected";
    case "pending":      return "badge-pending";
    default:             return "badge-unverified";
  }
};
