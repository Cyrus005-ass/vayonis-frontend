import type { SocialAccount } from "@/lib/api"

export const PLATFORM_LABELS: Record<string, string> = {
  meta: "Facebook",
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X",
}

export const platformLabel = (p: string) =>
  PLATFORM_LABELS[p.toLowerCase()] ?? p.charAt(0).toUpperCase() + p.slice(1)

const DAY_MS = 24 * 60 * 60 * 1000

// Santé d'un compte, déduite de la date d'expiration du jeton
export function accountHealth(a: SocialAccount): { label: string; ok: boolean; expired: boolean } {
  if (!a.token_expires_at) return { label: "Connecté", ok: true, expired: false }
  const left = new Date(a.token_expires_at).getTime() - Date.now()
  if (left <= 0) return { label: "Expiré", ok: false, expired: true }
  if (left < 7 * DAY_MS) return { label: "Expire bientôt", ok: false, expired: false }
  return { label: "Connecté", ok: true, expired: false }
}

const dateTime = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
})

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
export const formatDateTime = (iso: string) => capitalize(dateTime.format(new Date(iso)))