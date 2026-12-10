"use client"

import Link from "next/link"
import { useCallback, useEffect, useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { PostStatusBadge } from "@/components/ui/badge"
import { ApiError, listPosts, type Post } from "@/lib/api"
import { formatDateTime } from "@/lib/social"

const FILTERS = [
  { key: "all", label: "Toutes", match: () => true },
  { key: "draft", label: "Brouillons", match: (p: Post) => p.status === "draft" },
  { key: "scheduled", label: "Programmées", match: (p: Post) => p.status === "scheduled" },
  { key: "published", label: "Publiées", match: (p: Post) => p.status === "published" },
  {
    key: "failed",
    label: "Échecs",
    match: (p: Post) => p.status === "failed" || p.status === "partially_failed",
  },
] as const

const PAGE = 20

export default function PublicationsPage() {
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all")
  const [visible, setVisible] = useState(PAGE)

  const load = useCallback(async () => {
    try {
      const data = await listPosts()
      setPosts([...data].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()))
      setError(null)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Impossible de charger vos publications.")
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f.key, posts ? posts.filter(f.match).length : 0])),
    [posts]
  )
  const filtered = useMemo(() => {
    const f = FILTERS.find((x) => x.key === filter)!
    return (posts ?? []).filter(f.match)
  }, [posts, filter])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold">Publications</h1>
          <p className="text-muted-foreground">Toutes vos publications, du brouillon à la publication.</p>
        </div>
        <Link href="/publications/nouvelle" className={buttonVariants()}>
          <Plus />
          Nouvelle publication
        </Link>
      </div>

      {error ? (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm text-foreground">
          <p>{error}</p>
          <Button variant="outline" size="sm" onClick={load}>
            Réessayer
          </Button>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer par statut">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => {
              setFilter(f.key)
              setVisible(PAGE)
            }}
            className={`rounded-full border px-4 py-2 text-sm font-medium outline-none transition-colors duration-150 focus-visible:ring-3 focus-visible:ring-primary/30 ${
              filter === f.key
                ? "border-primary bg-accent text-accent-foreground"
                : "border-input bg-card text-foreground hover:border-primary/50"
            }`}
          >
            {f.label}
            {posts ? <span className="ml-1.5 font-numbers text-muted-foreground">{counts[f.key]}</span> : null}
          </button>
        ))}
      </div>

      {!posts ? (
        <div className="flex flex-col gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-lg border border-border bg-card px-6 py-12 text-center">
          <p className="font-heading text-lg font-medium">
            {posts.length === 0 ? "Votre première publication vous attend" : "Aucune publication dans cette catégorie"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {posts.length === 0 ? "Créez-la, choisissez vos réseaux et programmez-la." : "Essayez un autre filtre."}
          </p>
          {posts.length === 0 ? (
            <Link href="/publications/nouvelle" className={`${buttonVariants()} mt-5`}>
              Créer une publication
            </Link>
          ) : null}
        </div>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {filtered.slice(0, visible).map((p) => (
              <li key={p.id}>
                <Link
                  href={`/publications/${p.id}`}
                  className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-3 outline-none transition-[box-shadow,border-color] duration-150 hover:border-primary/40 hover:shadow-md focus-visible:ring-3 focus-visible:ring-primary/30"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{p.caption?.trim() || "Sans légende"}</p>
                    <p className="text-sm text-muted-foreground">{formatDateTime(p.scheduled_at ?? p.created_at)}</p>
                  </div>
                  <PostStatusBadge status={p.status} />
                </Link>
              </li>
            ))}
          </ul>
          {filtered.length > visible ? (
            <Button variant="outline" className="self-center" onClick={() => setVisible(visible + PAGE)}>
              Voir plus
            </Button>
          ) : null}
        </>
      )}
    </div>
  )
}