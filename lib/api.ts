// Client de l'API VAYONIS (FastAPI). À utiliser depuis des composants client.
// Jeton stocké dans localStorage pour la première version (à remplacer par un cookie sécurisé avant la production).

import type { components } from "./api-types";

type Schemas = components["schemas"];

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const API = `${API_URL}/api/v1`;
const TOKEN_KEY = "vayonis_token";

// ---------- Jeton ----------
export const auth = {
  getToken: () =>
    typeof window === "undefined" ? null : window.localStorage.getItem(TOKEN_KEY),
  setToken: (token: string) => window.localStorage.setItem(TOKEN_KEY, token),
  clear: () => window.localStorage.removeItem(TOKEN_KEY),
};

// ---------- Erreurs ----------
export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const FR_DETAILS: Record<string, string> = {
  "Post not found": "Publication introuvable.",
  "Social account not found": "Compte social introuvable.",
  "Post has no targets to publish to": "Ajoutez au moins un réseau avant de publier.",
};

export function friendlyMessage(status: number, detail?: string): string {
  if (status === 401) return "Votre session a expiré. Reconnectez-vous.";
  if (status === 403) return "Action non autorisée.";
  if (status === 404) return "Élément introuvable.";
  if (status === 405 || status >= 500) return "Le service est momentanément indisponible. Réessayez dans un instant.";
  return FR_DETAILS[detail ?? ""] ?? "Une erreur est survenue. Réessayez.";
}

// ---------- Appel générique ----------
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const token = auth.getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  // JSON par défaut ; pour FormData et URLSearchParams, le navigateur gère le Content-Type
  const body = init.body;
  if (
    body &&
    !(body instanceof FormData) &&
    !(body instanceof URLSearchParams) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${API}${path}`, { ...init, headers });

  if (res.status === 401 && token) {
    // Jeton expiré ou invalide : on déconnecte et on renvoie vers la connexion
    auth.clear();
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/connexion")) {
      window.location.href = "/connexion";
    }
  }

  if (!res.ok) {
    let detail: string | undefined;
    try {
      const data = await res.json();
      if (typeof data?.detail === "string") detail = data.detail;
    } catch {
      /* corps vide ou non JSON */
    }
    console.warn(`[api] ${init.method ?? "GET"} ${path} -> ${res.status}`, detail ?? "");
    throw new ApiError(res.status, friendlyMessage(res.status, detail));
  }

  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

// ---------- Types (générés depuis l'API, resserrés par le contrat de données) ----------
// lib/api-types.ts vient de l'OpenAPI du backend (npm run gen:api). L'OpenAPI
// expose platform, status et content_type en string libre : les unions ci-dessous,
// fidèles au contrat, remplacent ces string. Aucun autre champ n'est redéfini à la main.

export type Platform = "facebook" | "instagram" | "linkedin" | "tiktok" | "youtube";
export type ConnectPlatform = "meta" | "instagram" | "linkedin" | "tiktok" | "youtube";
export type ContentType = "post_classique" | "reel" | "text";
export type PostStatus =
  | "draft"
  | "scheduled"
  | "processing"
  | "published"
  | "partially_failed"
  | "failed";
export type TargetStatus = "pending" | "processing" | "published" | "failed";

export type TokenResponse = Schemas["TokenResponse"];
export type Onboarding = Schemas["OnboardingAnswers"];
export type User = Schemas["UserResponse"];

export type Post = Omit<Schemas["PostResponse"], "content_type" | "status"> & {
  content_type: ContentType;
  status: PostStatus;
};

export type PostTarget = Omit<Schemas["PostTargetResponse"], "platform" | "status"> & {
  platform: Platform;
  status: TargetStatus;
};

export type PostDetail = Omit<Post, "user_id"> & { targets: PostTarget[] };

export type SocialAccount = Omit<Schemas["SocialAccountResponse"], "platform"> & {
  platform: Platform;
};

export type CreatePostData = Omit<Schemas["PostCreate"], "content_type"> & {
  content_type?: ContentType;
};

// L'endpoint analytics renvoie un objet libre dans l'OpenAPI, sans schéma.
export type Analytics = { total_posts: number; published: number; scheduled: number; failed: number };

// ---------- Authentification ----------
export async function register(data: Schemas["UserRegister"]) {
  const res = await request<TokenResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
  auth.setToken(res.access_token);
  return res;
}

// Attention : la connexion attend un formulaire (username = e-mail), pas du JSON
export async function login(email: string, password: string) {
  const body = new URLSearchParams({ username: email, password });
  const res = await request<TokenResponse>("/auth/login", { method: "POST", body });
  auth.setToken(res.access_token);
  return res;
}

// googleAccessToken : jeton d'accès obtenu côté client (pas un ID token)
export async function loginWithGoogle(googleAccessToken: string) {
  const res = await request<TokenResponse>("/auth/google", {
    method: "POST",
    body: JSON.stringify({ access_token: googleAccessToken }),
  });
  auth.setToken(res.access_token);
  return res;
}

export const logout = () => auth.clear();

// ---------- Utilisateur ----------
export const getMe = () => request<User>("/users/me");

// ---------- Publications ----------
export const listPosts = () => request<Post[]>("/posts");
export const getPost = (id: string) => request<PostDetail>(`/posts/${id}`);

export const createPost = (data: CreatePostData) =>
  request<Post>("/posts", { method: "POST", body: JSON.stringify(data) });

export function uploadPostMedia(postId: string, file: File) {
  const form = new FormData();
  form.append("file", file);
  return request<Schemas["PostMediaResponse"]>(`/posts/${postId}/media`, { method: "POST", body: form });
}

export const addPostTarget = (postId: string, socialAccountId: string, platform: Platform) =>
  request<PostTarget>(`/posts/${postId}/targets`, {
    method: "POST",
    body: JSON.stringify({ social_account_id: socialAccountId, platform } satisfies Schemas["PostTargetCreate"]),
  });

// Lance la publication en tâche de fond : il faut ensuite interroger getPost() jusqu'au statut final
export const publishPost = (postId: string) =>
  request<PostTarget[]>(`/posts/${postId}/publish`, { method: "POST" });

// Publie ou republie une seule cible (réponse synchrone : attend le résultat)
export const publishTarget = (postTargetId: string) =>
  request<PostTarget>(`/posts/post-targets/${postTargetId}/publish`, { method: "POST" });

const FINAL_STATUSES: PostStatus[] = ["published", "partially_failed", "failed"];

export async function waitForPostResult(postId: string, intervalMs = 2500, maxTries = 96) {
  for (let i = 0; i < maxTries; i++) {
    const post = await getPost(postId);
    if (FINAL_STATUSES.includes(post.status)) return post;
    await new Promise((r) => setTimeout(r, intervalMs));
  }
  throw new ApiError(408, "La publication prend plus de temps que prévu.");
}

// ---------- Comptes sociaux ----------
export const listSocialAccounts = () => request<SocialAccount[]>("/social-accounts");

// Renvoie l'adresse d'autorisation à ouvrir dans le navigateur
export const getConnectUrl = (platform: ConnectPlatform) =>
  request<Schemas["OAuthConnectResponse"]>(`/social-accounts/${platform}/connect`);

// ---------- Statistiques et avis ----------
export const getAnalytics = () => request<Analytics>("/analytics");

export const sendFeedback = (rating: number, comment?: string | null) =>
  request<Schemas["FeedbackResponse"]>("/feedback", {
    method: "POST",
    body: JSON.stringify({ rating, comment } satisfies Schemas["FeedbackCreate"]),
  });