"use client"

import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ApiError, getConnectUrl, listSocialAccounts, type ConnectPlatform, type SocialAccount } from "@/lib/api"

const PLATFORMS: { key: ConnectPlatform; label: string; text: string }[] = [
  { key: "meta", label: "Facebook", text: "Connectez vos pages Facebook." },
  { key: "instagram", label: "Instagram", text: "Connectez votre compte Instagram." },
  { key: "linkedin", label: "LinkedIn", text: "Connectez votre compte LinkedIn." },
  { key: "tiktok", label: "TikTok", text: "Connectez votre compte TikTok." },
  { key: "youtube", label: "YouTube", text: "Connectez votre chaîne YouTube." },
]

const LABELS: Record<string, string> = {
  meta: "Facebook",
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X",
}
const platformLabel = (p: string) => LABELS[p.toLowerCase()] ?? p.charAt(0).toUpperCase() + p.slice(1)

// Les comptes Facebook sont enregistrés sous « facebook » mais se reconnectent via « meta »
const connectKey = (platform: string): ConnectPlatform => {
  const p = platform.toLowerCase()
  return (p === "facebook" ? "meta" : p) as ConnectPlatform
}

const DAY_MS = 24 * 60 * 60 * 1000
const longDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" })

function health(a: SocialAccount): { label: string; variant: "published" | "warning" | "failed"; needsAction: boolean } {
  if (!a.token_expires_at) return { label: "Connecté", variant: "published", needsAction: false }
  const left = new Date(a.token_expires_at).getTime() - Date.now()
  if (left <= 0) return { label: "Expiré", variant: "failed", needsAction: true }
  if (left < 7 * DAY_MS) return { label: "Expire bientôt", variant: "warning", needsAction: true }
  return { label: "Connecté", variant: "published", needsAction: false }
}

function Initial({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-lg font-medium text-accent-foreground"
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  )
}

export default function ComptesPage() {
  const [accounts, setAccounts] = useState<SocialAccount[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [connectErrors, setConnectErrors] = useState<Record<string, string>>({})

  const load = useCallback(async () => {
    try {
      setAccounts(await listSocialAccounts())
      setError(null)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Impossible de charger vos comptes.")
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  // Ouvre la page d'autorisation du réseau. Au retour, le backend redirige vers /dashboard?connected=...
  async function connect(key: ConnectPlatform) {
    setBusy(key)
    setConnectErrors((c) => ({ ...c, [key]: "" }))
    try {
      const { authorization_url } = await getConnectUrl(key)
      window.location.assign(authorization_url)
    } catch (e) {
      const message =
        e instanceof ApiError
          ? e.status === 503
            ? "Ce réseau n'est pas encore activé."
            : e.message
          : "Impossible de joindre le serveur."
      setConnectErrors((c) => ({ ...c, [key]: message }))
      setBusy(null)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold">Comptes</h1>
        <p className="text-muted-foreground">Connectez vos réseaux pour publier depuis VAYONIS.</p>
      </div>

      {error ? (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm text-foreground">
          <p>{error}</p>
          <Button variant="outline" size="sm" onClick={load}>
            Réessayer
          </Button>
        </div>
      ) : null}

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Réseaux connectés</h2>

        {!accounts ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-28 animate-pulse rounded-lg bg-muted" />
            <div className="h-28 animate-pulse rounded-lg bg-muted" />
          </div>
        ) : accounts.length === 0 ? (
          <div className="rounded-lg border border-border bg-card px-6 py-10 text-center">
            <p className="font-heading text-lg font-medium">Aucun réseau connecté</p>
            <p className="mt-1 text-sm text-muted-foreground">Connectez votre premier réseau ci-dessous pour commencer à publier.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {accounts.map((a) => {
              const h = health(a)
              const name = a.display_name || platformLabel(a.platform)
              const key = connectKey(a.platform)
              return (
                <Card key={a.id} className="py-4">
                  <CardContent className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <Initial name={name} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{name}</p>
                        <p className="text-sm text-muted-foreground">{platformLabel(a.platform)}</p>
                      </div>
                      <Badge variant={h.variant}>{h.label}</Badge>
                    </div>
                    {a.token_expires_at ? (
                      <p className="text-sm text-muted-foreground">
                        Connexion valable jusqu&apos;au {longDate.format(new Date(a.token_expires_at))}.
                      </p>
                    ) : null}
                    {h.needsAction ? (
                      <div className="flex flex-col gap-2">
                        <Button variant="outline" size="sm" className="self-start" loading={busy === key} onClick={() => connect(key)}>
                          Reconnecter
                        </Button>
                        {connectErrors[key] ? <p className="text-sm text-foreground">{connectErrors[key]}</p> : null}
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Connecter un réseau</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORMS.map((p) => (
            <Card key={p.key} className="py-4">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Initial name={p.label} />
                  <div>
                    <CardTitle className="text-lg">{p.label}</CardTitle>
                    <CardDescription>{p.text}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button className="self-start" loading={busy === p.key} onClick={() => connect(p.key)}>
                  Connecter
                </Button>
                {connectErrors[p.key] ? <p className="text-sm text-foreground">{connectErrors[p.key]}</p> : null}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}