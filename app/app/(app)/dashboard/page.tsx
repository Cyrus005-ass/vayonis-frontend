"use client"

import { Suspense, useCallback, useEffect, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PostStatusBadge } from "@/components/ui/badge"
import { useUser } from "@/components/app/user-context"
import {
  ApiError,
  getAnalytics,
  listPosts,
  listSocialAccounts,
  type Analytics,
  type Post,
  type SocialAccount,
} from "@/lib/api"

const PLATFORM_LABELS: Record<string, string> = {
  meta: "Facebook",
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X",
}
const platformLabel = (p: string) =>
  PLATFORM_LABELS[p.toLowerCase()] ?? p.charAt(0).toUpperCase() + p.slice(1)

const DAY_MS = 24 * 60 * 60 * 1000
const dateTime = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
})
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

// Santé d'un réseau, déduite de la date d'expiration du jeton
function accountHealth(a: SocialAccount): { label: string; ok: boolean } {
  if (!a.token_expires_at) return { label: "Connecté", ok: true }
  const left = new Date(a.token_expires_at).getTime() - Date.now()
  if (left <= 0) return { label: "Expiré", ok: false }
  if (left < 7 * DAY_MS) return { label: "Expire bientôt", ok: false }
  return { label: "Connecté", ok: true }
}

type Data = { analytics: Analytics; posts: Post[]; accounts: SocialAccount[] }

// Message affiché au retour de la connexion d'un réseau (?connected= ou ?connect_error=)
function ConnectBanner() {
  const router = useRouter()
  const params = useSearchParams()
  const connected = params.get("connected")
  const failed = params.get("connect_error")
  const message = params.get("message")
  if (!connected && !failed) return null
  return (
    <div
      role="status"
      className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm text-foreground ${
        connected ? "border-turquoise bg-turquoise/25" : "border-destructive bg-destructive/15"
      }`}
    >
      <p>
        {connected
          ? `${platformLabel(connected)} est connecté.`
          : `La connexion à ${platformLabel(failed ?? "")} a échoué.${message ? ` ${message}` : ""}`}
      </p>
      <button
        type="button"
        aria-label="Fermer"
        onClick={() => router.replace("/dashboard")}
        className="rounded-full p-1 outline-none hover:bg-black/5 focus-visible:ring-3 focus-visible:ring-primary/30"
      >
        <X className="size-4" />
      </button>
    </div>
  )
}

function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-muted ${className}`} />
}

function MetricCard({ label, value, dot }: { label: string; value: number | undefined; dot?: "turquoise" | "coral" }) {
  return (
    <Card className="gap-1 py-4">
      <CardContent>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          {dot ? <span aria-hidden className={`size-2 rounded-full ${dot === "coral" ? "bg-coral" : "bg-turquoise"}`} /> : null}
          {label}
        </p>
        {value === undefined ? (
          <Skeleton className="mt-2 h-9 w-16" />
        ) : (
          <p className="font-numbers text-3xl font-medium">{value}</p>
        )}
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  const user = useUser()
  const [data, setData] = useState<Data | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      const [analytics, posts, accounts] = await Promise.all([getAnalytics(), listPosts(), listSocialAccounts()])
      setData({ analytics, posts, accounts })
      setError(null)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Impossible de charger vos données.")
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const next = useMemo(() => {
    if (!data) return undefined
    const now = Date.now()
    return data.posts
      .filter((p) => p.status === "scheduled" && p.scheduled_at && new Date(p.scheduled_at).getTime() > now)
      .sort((a, b) => new Date(a.scheduled_at!).getTime() - new Date(b.scheduled_at!).getTime())[0]
  }, [data])

  const recent = useMemo(
    () =>
      data
        ? [...data.posts].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 5)
        : [],
    [data]
  )

  const firstName = user.full_name?.trim().split(/\s+/)[0]
  const a = data?.analytics

  return (
    <div className="flex flex-col gap-8">
      <Suspense fallback={null}>
        <ConnectBanner />
      </Suspense>

      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold">Bonjour {firstName ? `${firstName}` : ""}</h1>
        <p className="text-muted-foreground">Voici où en sont vos publications.</p>
      </div>

      {error ? (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm text-foreground">
          <p>{error}</p>
          <Button variant="outline" size="sm" onClick={load}>
            Réessayer
          </Button>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard label="Publications" value={a?.total_posts} />
        <MetricCard label="Publiées" value={a?.published} dot="turquoise" />
        <MetricCard label="Programmées" value={a?.scheduled} />
        <MetricCard label="Échecs" value={a?.failed} dot={a && a.failed > 0 ? "coral" : undefined} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Publications récentes</CardTitle>
            <CardDescription>Vos 5 dernières publications.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {!data ? (
              <>
                <Skeleton className="h-14" />
                <Skeleton className="h-14" />
                <Skeleton className="h-14" />
              </>
            ) : recent.length === 0 ? (
              <div className="rounded-lg bg-muted px-4 py-8 text-center">
                <p className="font-heading text-lg font-medium">Votre première publication vous attend</p>
                <p className="mt-1 text-sm text-muted-foreground">Créez-la et programmez-la : elle apparaîtra ici.</p>
              </div>
            ) : (
              recent.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 rounded-lg bg-muted px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{p.caption?.trim() || "Sans légende"}</p>
                    <p className="text-xs text-muted-foreground">
                      {capitalize(dateTime.format(new Date(p.scheduled_at ?? p.created_at)))}
                    </p>
                  </div>
                  <PostStatusBadge status={p.status} />
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <section className="rounded-lg bg-charcoal p-5 text-white">
            <p className="text-sm text-white/80">Prochaine publication</p>
            {!data ? (
              <div className="mt-3 h-8 w-40 animate-pulse rounded-lg bg-white/15" />
            ) : next ? (
              <>
                <p className="mt-2 font-heading text-xl leading-snug font-medium">
                  {capitalize(dateTime.format(new Date(next.scheduled_at!)))}
                </p>
                <p className="mt-2 line-clamp-2 text-sm text-white/90">{next.caption?.trim() || "Sans légende"}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-white/90">Aucune publication programmée pour le moment.</p>
            )}
          </section>

          <Card>
            <CardHeader>
              <CardTitle>Santé des réseaux</CardTitle>
              <CardDescription>État de vos comptes connectés.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {!data ? (
                <>
                  <Skeleton className="h-6" />
                  <Skeleton className="h-6" />
                </>
              ) : data.accounts.length === 0 ? (
                <p className="text-sm text-muted-foreground">Aucun réseau connecté pour le moment.</p>
              ) : (
                data.accounts.map((acc) => {
                  const h = accountHealth(acc)
                  return (
                    <div key={acc.id} className="flex items-center gap-3 text-sm">
                      <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${h.ok ? "bg-turquoise" : "bg-coral"}`} />
                      <span className="flex-1 truncate font-medium">{acc.display_name || platformLabel(acc.platform)}</span>
                      <span className="text-muted-foreground">
                        {platformLabel(acc.platform)} · {h.label}
                      </span>
                    </div>
                  )
                })
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}