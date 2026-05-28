"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import Cookies from "js-cookie";
import type { AuthUser } from "@/types";

interface Ctx { user: AuthUser|null; login:(u:AuthUser)=>void; logout:()=>void; isAdmin:boolean; loading:boolean; }
const AuthContext = createContext<Ctx>({ user:null, login:()=>{}, logout:()=>{}, isAdmin:false, loading:true });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]     = useState<AuthUser|null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = Cookies.get("ss_user");
    if (raw) { try { setUser(JSON.parse(raw)); } catch {} }
    setLoading(false);
  }, []);

  const login = (u: AuthUser) => {
    Cookies.set("ss_token", u.token, { expires: 7 });
    Cookies.set("ss_user",  JSON.stringify(u), { expires: 7 });
    setUser(u);
  };
  const logout = () => {
    Cookies.remove("ss_token"); Cookies.remove("ss_user");
    setUser(null);
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin: user?.role === "Admin", loading }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
