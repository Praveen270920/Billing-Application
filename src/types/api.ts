export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  status?: number;
  errors?: Record<string, string[]>;
}

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface AdminProfileResponse {
  success: boolean;
  data: AdminProfile;
  message?: string;
}

