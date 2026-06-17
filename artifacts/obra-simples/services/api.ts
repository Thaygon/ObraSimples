import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE = `https://${process.env.EXPO_PUBLIC_DOMAIN}/api`;

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  userType: "client" | "provider";
  avatarColor: string;
  initials: string;
  profession: string | null;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) throw new Error((json as { error?: string }).error ?? "Erro desconhecido");
  return json as T;
}

export const TOKEN_KEY = "@obra_simples_token";

export async function apiRegister(data: {
  name: string;
  email: string;
  phone: string;
  password: string;
  userType: "client" | "provider";
}): Promise<AuthResponse> {
  const result = await post<AuthResponse>("/auth/register", data);
  await AsyncStorage.setItem(TOKEN_KEY, result.token);
  return result;
}

export async function apiLogin(data: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const result = await post<AuthResponse>("/auth/login", data);
  await AsyncStorage.setItem(TOKEN_KEY, result.token);
  return result;
}

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function clearToken(): Promise<void> {
  await AsyncStorage.removeItem(TOKEN_KEY);
}

async function authGet<T>(path: string): Promise<T> {
  const token = await getToken();
  const res = await fetch(`${BASE}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  const json = await res.json();
  if (!res.ok) throw new Error((json as { error?: string }).error ?? "Erro desconhecido");
  return json as T;
}

export interface ApiFeedPost {
  id: string;
  professionalId: string;
  professionalName: string;
  profession: string;
  avatarColor: string;
  initials: string;
  description: string;
  imageGradient: [string, string];
  likes: number;
  comments: number;
  timestamp: string;
  liked: boolean;
  category: string;
}

export interface ApiProfessional {
  id: string;
  name: string;
  profession: string;
  rating: number;
  reviewCount: number;
  distance: string;
  priceRange: string;
  verified: boolean;
  online: boolean;
  avatarColor: string;
  initials: string;
  description: string;
  specialties: string[];
  lat: number;
  lng: number;
  completedJobs: number;
  responseTime: string;
  memberSince: string;
}

export async function getFeed(): Promise<ApiFeedPost[]> {
  return authGet<ApiFeedPost[]>("/feed");
}

export async function getProfessionals(category?: string): Promise<ApiProfessional[]> {
  const qs = category ? `?category=${encodeURIComponent(category)}` : "";
  return authGet<ApiProfessional[]>(`/professionals${qs}`);
}
