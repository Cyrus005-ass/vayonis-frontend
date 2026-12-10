"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { ImagePlus, X } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ApiError,
  addPostTarget,
  createPost,
  listSocialAccounts,
  publishPost,
  uploadPostMedia,
  type SocialAccount,
} from "@/lib/api"
import { accountHealth, platformLabel } from "@/lib/social"

type Mode = "now" | "schedule" | "draft"

const MODES: { key: Mode; label: string; text: string }[] = [
  { key: "now", label: "Publier maintenant", text: "Envoi immédiat sur les réseaux choisis." },
  { key: "schedule", label: "Programmer", text: "Choisissez le jour et l'heure." },
  { key: "draft", label: "Brouillon", text: "Enregistrez sans publier." },
]

const MAX_FILES = 10

// Valeur minimale du champ date/heure (heure locale)
function localNowForInput() {
  const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  return d.toISOString().slice(0, 16)
}

export default function NouvellePublicationPage() {
  const router = useRouter()
  const [caption, setCaption] = useState("")
  const [files, setFiles] = useState<File[]>([])
  const [accounts, setAccounts] = useState<SocialAccount[] | null>(null)
  const [selected, setSelected] = useState<string[]>([])
  const [mode, setMode] = useState<Mode>("now")
  const [when, setWhen] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [step, setStep] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [createdId, setCreatedId] = useState<string | null>(null)

  useEffect(() => {
    listSocialAccounts()
      .then(setAccounts)
      .catch(() => setAccounts([]))
  }, [])

  // Aperçus des médias choisis
  const previews = useMemo(() => files.map((file) => ({ file, url: URL.createObjectURL(file) })), [files])
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews])

  function addFiles(list: FileList | null) {
    if (!list) return
    const next = [...files, ...Array.from(list)].slice(0, MAX_FILES)
    setFiles(next)
  }

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  function validate(): string | null {
    if (!caption.trim() && files.length === 0) return "Ajoutez une légende ou au moins un média."
    if (mode !== "draft" && selected.length === 0) return "Choisissez au moins un réseau."
    if (mode === "schedule") {
      if (!when) return "Choisissez la date et l'heure de publication."
      if (new Date(when).getTime() <= Date.now()) return "La date de publication doit être dans le futur."
    }
    return null
  }

  async function submit() {
    const problem = validate()
    if (problem) {
      setError(problem)
      return
    }
    setError(null)
    setSubmitting(true)
    try {
      setStep("Création de la publication…")
      const post = await createPost({
        caption: caption.trim() || null,
        scheduled_at: mode === "schedule" ? new Date(when).toISOString() : null,
      })
      setCreatedId(post.id)

      for (let i = 0; i < files.length; i++) {
        setStep(`Envoi des médias (${i + 1}/${files.length})…`)
        await uploadPostMedia(post.id, files[i])
      }

      const chosen = (accounts ?? []).filter((a) => selected.includes(a.id))
      if (chosen.length > 0) {
        setStep("Ajout des réseaux…")
        for (const a of chosen) await addPostTarget(post.id, a.id, a.platform)
      }

      if (mode === "now") {
        setStep("Lancement de la publication…")
        await publishPost(post.id)
      }
      router.push(`/publications/${post.id}`)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Une erreur est survenue. Vérifiez votre connexion.")
      setSubmitting(false)
    }
  }

  const label = mode === "now" ? "Publier maintenant" : mode === "schedule" ? "Programmer la publication" : "Enregistrer le brouillon"

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-1">
        <Link href="/publications" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          ← Publications
        </Link>
        <h1 className="text-3xl font-bold">Nouvelle publication</h1>
      </div>

      {error ? (
        <div role="alert" className="flex flex-col gap-2 rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm text-foreground">
          <p>{error}</p>
          {createdId ? (
            <p>
              Un brouillon a déjà été créé.{" "}
              <Link href={`/publications/${createdId}`} className="font-semibold text-primary underline underline-offset-4">
                Ouvrir le brouillon
              </Link>
            </p>
          ) : null}
        </div>
      ) : null}

      <section className="flex flex-col gap-2">
        <Label htmlFor="caption">Légende</Label>
        <Textarea
          id="caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Écrivez votre légende…"
          disabled={submitting}
        />
        <p className="text-right text-xs text-muted-foreground">{caption.length} caractères</p>
      </section>

      <section className="flex flex-col gap-3">
        <Label>Médias</Label>
        {previews.length > 0 ? (
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {previews.map((p, i) => (
              <li key={p.url} className="relative aspect-square overflow-hidden rounded-lg border border-border bg-muted">
                {p.file.type.startsWith("video/") ? (
                  <video src={p.url} className="size-full object-cover" muted />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.url} alt={p.file.name} className="size-full object-cover" />
                )}
                <button
                  type="button"
                  aria-label={`Retirer ${p.file.name}`}
                  onClick={() => setFiles(files.filter((_, idx) => idx !== i))}
                  disabled={submitting}
                  className="absolute top-1 right-1 flex size-7 items-center justify-center rounded-full bg-charcoal/80 text-white outline-none focus-visible:ring-3 focus-visible:ring-primary/40"
                >
                  <X className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {files.length < MAX_FILES ? (
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input bg-card px-4 py-6 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:border-primary/60 hover:text-foreground">
            <ImagePlus className="size-5" aria-hidden />
            Ajouter des images ou des vidéos
            <input
              type="file"
              accept="image/*,video/*"
              multiple
              className="sr-only"
              disabled={submitting}
              onChange={(e) => {
                addFiles(e.target.files)
                e.target.value = ""
              }}
            />
          </label>
        ) : (
          <p className="text-sm text-muted-foreground">Maximum {MAX_FILES} médias.</p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <Label>Réseaux</Label>
        {!accounts ? (
          <div className="h-16 animate-pulse rounded-lg bg-muted" />
        ) : accounts.length === 0 ? (
          <div className="rounded-lg border border-border bg-card px-4 py-5 text-sm">
            <p className="text-muted-foreground">Aucun réseau connecté. Connectez-en un pour pouvoir publier.</p>
            <Link href="/comptes" className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-3`}>
              Connecter un réseau
            </Link>
          </div>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {accounts.map((a) => {
              const h = accountHealth(a)
              const on = selected.includes(a.id)
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={on}
                  disabled={h.expired || submitting}
                  onClick={() => toggle(a.id)}
                  className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left outline-none transition-colors duration-150 focus-visible:ring-3 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60 ${
                    on ? "border-primary bg-accent" : "border-input bg-card hover:border-primary/50"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 text-[11px] ${
                      on ? "border-primary bg-primary text-primary-foreground" : "border-input"
                    }`}
                  >
                    {on ? "✓" : ""}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{a.display_name || platformLabel(a.platform)}</span>
                    <span className="block text-xs text-muted-foreground">
                      {platformLabel(a.platform)}
                      {h.expired ? " · Expiré : reconnectez-le dans Comptes" : h.ok ? "" : ` · ${h.label}`}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <Label>Quand ?</Label>
        <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Moment de publication">
          {MODES.map((m) => (
            <button
              key={m.key}
              type="button"
              role="radio"
              aria-checked={mode === m.key}
              disabled={submitting}
              onClick={() => setMode(m.key)}
              className={`rounded-lg border px-4 py-3 text-left outline-none transition-colors duration-150 focus-visible:ring-3 focus-visible:ring-primary/30 ${
                mode === m.key ? "border-primary bg-accent" : "border-input bg-card hover:border-primary/50"
              }`}
            >
              <span className="block text-sm font-medium">{m.label}</span>
              <span className="block text-xs text-muted-foreground">{m.text}</span>
            </button>
          ))}
        </div>
        {mode === "schedule" ? (
          <div className="flex max-w-xs flex-col gap-2">
            <Label htmlFor="when">Date et heure</Label>
            <Input id="when" type="datetime-local" min={localNowForInput()} value={when} onChange={(e) => setWhen(e.target.value)} disabled={submitting} />
          </div>
        ) : null}
      </section>

      <div className="flex flex-col gap-3 border-t border-border pt-6">
        {submitting ? <p className="text-sm text-muted-foreground" role="status">{step}</p> : null}
        <div className="flex flex-wrap gap-3">
          <Button size="lg" loading={submitting} onClick={submit}>
            {label}
          </Button>
          <Link href="/publications" className={buttonVariants({ variant: "outline", size: "lg" })} aria-disabled={submitting}>
            Annuler
          </Link>
        </div>
      </div>
    </div>
  )
}