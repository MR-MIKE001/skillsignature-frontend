export interface SignUpRequest { fullName: string; email: string; password: string; country: string; primarySkill: string; }
export interface LoginRequest  { email: string; password: string; }
export interface AuthResponse  { token: string; userId: number; fullName: string; email: string; role: string; }

export interface ProfileResponse {
  userId: number; fullName: string; email: string;
  bio: string; location: string; country: string;
  primarySkill: string; otherSkills: string[];
  gitHubLink: string|null; linkedInLink: string|null; portfolioUrl: string|null;
  profilePhotoUrl: string|null; verificationStatus: string; projectCount: number;
}
export interface UpdateProfileRequest {
  bio: string; location: string; country: string; primarySkill: string;
  otherSkills: string[]; gitHubLink: string|null; linkedInLink: string|null; portfolioUrl: string|null;
}
export interface PublicProfileSummary {
  userId: number; fullName: string; primarySkill: string|null; otherSkills: string[];
  country: string|null; location: string|null; bio: string|null;
  profilePhotoUrl: string|null; gitHubLink: string|null; linkedInLink: string|null;
  portfolioUrl: string|null; verificationStatus: string; projectCount: number;
}
export interface CreateProjectRequest { title: string; description: string; gitHubUrl: string; liveDemoUrl: string|null; techStack: string[]; }
export interface ProjectResponse {
  id: number; title: string; description: string; gitHubUrl: string; liveDemoUrl: string|null;
  techStack: string[]; status: string; rejectionReason: string|null; submittedAt: string;
}
export interface DeveloperListItem {
  userId: number; fullName: string; email: string; primarySkill: string;
  verificationStatus: string; isActive: boolean; createdAt: string; profilePhotoUrl: string|null;
}
export interface AdminProjectReviewRequest { status: string; rejectionReason: string|null; }
export interface AdminVerifyDeveloperRequest { verificationStatus: string; }
export interface AdminUpdateStatusRequest { isActive: boolean; }
export interface ApiResponse<T> { success: boolean; message: string; data: T|null; errors: unknown|null; }
export interface AuthUser { userId: number; fullName: string; email: string; role: "Developer"|"Admin"; token: string; }
