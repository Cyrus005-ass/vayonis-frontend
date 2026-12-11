"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge, PostStatusBadge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ApiError, getPost, publishPost, publishTarget, type PostDetail, type PostTarget } from "@/lib/api"
import { formatDateTime, platformLabel } from "@/lib/social"

const BUSY = ["processing", "pending", "queued"]

function targetBadge(status: string) {
  const s = status.toLowerCase()
  if (s === "published") return { label: "Publié", variant: "published" as const }
  if (s === "failed") return { label: "Échec", variant: "failed" as const }
  if (BUSY.includes(s)) return { label: s === "processing" ? "En cours" : "En attente", variant: "processing" as const }
  return { label: status, variant: "outline" as const }
}

function targetError(t: PostTarget): string | null {
  for (const k of ["error_message", "error", "last_error", "failure_reason"]) {
    const v = t[k]
    if (typeof v === "string" && v.trim()) return v
  }
  return null
}

export default function PublicationDetailClient({ id }: { id: string }) {
  const [post, setPost] = useState<PostDetail | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [publishing, setPublishing] = useState(false)
  const [retrying, setRetrying] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setPost(await getPost(id))
      setError(null)
    } catch (e) {
      setError(e instanceof ApiError ? (e.status === 404 ? "Publication introuvable." : e.message) : "Impossible de charger la publication.")
    }
  }, [id])

  useEffect(() => {
    load()
  }, [load])

  const busy = !!post && (post.status === "processing" || post.targets.some((t) => BUSY.includes(String(t.status).toLowerCase())))
  useEffect(() => {
    if (!busy) return
    const t = setTimeout(load, 2500)
    return () => clearTimeout(t)
  }, [busy, post, load])

  async function publish() {
    setPublishing(true)
    try {
      await publishPost(id)
      await load()
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "La publication a échoué.")
    }
    setPublishing(false)
  }

  async function retry(t: PostTarget) {
    setRetrying(t.id)
    try {
      await publishTarget(t.id)
      await load()
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "La nouvelle tentative a échoué.")
    }
    setRetrying(null)
  }

  const canPublish = !!post && post.targets.length > 0 && post.status !== "published" && !busy

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <Link href="/publications" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
        ← Publications
      </Link>

      {error ? (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm text-foreground">
          <p>{error}</p>
          <Button variant="outline" size="sm" onClick={load}>
            Réessayer
          </Button>
        </div>
      ) : null}

      {!post ? (
        error ? null : <div className="h-40 animate-pulse rounded-lg bg-muted" />
      ) : (
        <>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-bold">Publication</h1>
              <p className="text-muted-foreground">
                {post.scheduled_at ? `Prévue : ${formatDateTime(post.scheduled_at)}` : `Créée : ${formatDateTime(post.created_at)}`}
              </p>
            </div>
            <PostStatusBadge status={post.status} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Légende</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap">{post.caption?.trim() || "Sans légende"}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Réseaux</CardTitle>
              <CardDescription>
                {busy ? "Publication en cours… cette page se met à jour toute seule." : "Résultat de la publication sur chaque réseau."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {post.targets.length === 0 ? (
                <p className="text-sm text-muted-foreground">Aucun réseau choisi pour cette publication.</p>
              ) : (
                post.targets.map((t) => {
                  const b = targetBadge(String(t.status))
                  const err = targetError(t)
                  return (
                    <div key={t.id} className="flex flex-col gap-2 rounded-lg bg-muted px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium">{platformLabel(t.platform)}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant={b.variant}>{b.label}</Badge>
                          {String(t.status).toLowerCase() === "failed" ? (
                            <Button size="sm" variant="outline" loading={retrying === t.id} onClick={() => retry(t)}>
                              Réessayer
                            </Button>
                          ) : null}
                        </div>
                      </div>
                      {err ? <p className="text-sm text-foreground">{err}</p> : null}
                    </div>
                  )
                })
              )}
            </CardContent>
          </Card>

          {canPublish ? (
            <div>
              <Button size="lg" loading={publishing} onClick={publish}>
                Publier maintenant
              </Button>
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}
