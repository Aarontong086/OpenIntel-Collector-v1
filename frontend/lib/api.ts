const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

const TOKEN_STORAGE_KEY = "openintel_access_token";

type ApiResponse<T> = {
  code: number;
  message: string;
  data: T | null;
};

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export type RegisterResponse = {
  id: string;
  username: string;
};

export type LoginResponse = {
  access_token: string;
  token_type: string;
  user: {
    id: string;
    username: string;
  };
};

export type CurrentUser = {
  id: string;
  username: string;
  is_active: boolean;
  is_superuser: boolean;
};

export class ApiError extends Error {
  code: number;

  constructor(message: string, code = -1) {
    super(message);
    this.name = "ApiError";
    this.code = code;
  }
}

export function getAccessToken() {
  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setAccessToken(token: string) {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function clearAccessToken() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
) {
  const token = getAccessToken();
  const headers = new Headers(options.headers);

  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  let payload: ApiResponse<T> | null = null;

  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError("服务响应格式异常");
  }

  if (!response.ok || payload.code !== 0) {
    throw new ApiError(payload.message || "请求失败", payload.code);
  }

  return payload.data as T;
}

export function registerUser(payload: { username: string; password: string }) {
  return apiRequest<RegisterResponse>("/api/v1/auth/register", {
    method: "POST",
    body: payload,
  });
}

export function loginUser(payload: { username: string; password: string }) {
  return apiRequest<LoginResponse>("/api/v1/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function getCurrentUser() {
  return apiRequest<CurrentUser>("/api/v1/auth/me");
}
