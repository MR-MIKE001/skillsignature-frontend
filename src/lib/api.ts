import axios from "axios";
import Cookies from "js-cookie";
import type { ApiResponse, AuthResponse, SignUpRequest, LoginRequest, ProfileResponse, UpdateProfileRequest, PublicProfileSummary, CreateProjectRequest, ProjectResponse, DeveloperListItem, AdminProjectReviewRequest, AdminVerifyDeveloperRequest, AdminUpdateStatusRequest } from "@/types";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const api  = axios.create({ baseURL: BASE });

api.interceptors.request.use((c) => {
  const t = Cookies.get("ss_token");
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});
api.interceptors.response.use(r => r, err => {
  if (err.response?.status === 401 && typeof window !== "undefined") {
    Cookies.remove("ss_token"); Cookies.remove("ss_user");
    window.location.href = "/auth/login";
  }
  return Promise.reject(err);
});

export const authApi = {
  signUp: (d: SignUpRequest) => api.post<ApiResponse<AuthResponse>>("/api/auth/signup", d),
  login:  (d: LoginRequest)  => api.post<ApiResponse<AuthResponse>>("/api/auth/login", d),
};
export const profileApi = {
  getMyProfile:  ()                    => api.get<ApiResponse<ProfileResponse>>("/api/profile"),
  updateProfile: (d: UpdateProfileRequest) => api.put<ApiResponse<ProfileResponse>>("/api/profile/update", d),
  uploadPhoto:   (file: File)          => { const f = new FormData(); f.append("photo", file); return api.post<ApiResponse<string>>("/api/profile/photo", f, { headers: { "Content-Type": "multipart/form-data" } }); },
};
export const directoryApi = {
  getAll:  (p?: { skill?: string; country?: string; status?: string; page?: number; limit?: number }) =>
    api.get<ApiResponse<PublicProfileSummary[]>>("/api/directory", { params: p }),
  getById: (id: number) => api.get<ApiResponse<ProfileResponse>>(`/api/directory/${id}`),
};
export const projectApi = {
  create:        (d: CreateProjectRequest) => api.post<ApiResponse<ProjectResponse>>("/api/projects/create", d),
  getMyProjects: ()                        => api.get<ApiResponse<ProjectResponse[]>>("/api/projects/myprojects"),
};
export const adminApi = {
  getDevelopers:  ()                          => api.get<ApiResponse<DeveloperListItem[]>>("/api/admin/developers"),
  verifyDeveloper:(id: number, d: AdminVerifyDeveloperRequest) => api.put<ApiResponse<null>>(`/api/admin/developers/${id}/verify`, d),
  updateStatus:   (id: number, d: AdminUpdateStatusRequest)   => api.put<ApiResponse<null>>(`/api/admin/developers/${id}/status`, d),
  getProjects:    (status?: string)           => api.get<ApiResponse<ProjectResponse[]>>("/api/admin/projects", { params: { status } }),
  reviewProject:  (id: number, d: AdminProjectReviewRequest)  => api.put<ApiResponse<null>>(`/api/admin/projects/${id}/review`, d),
};
export default api;
