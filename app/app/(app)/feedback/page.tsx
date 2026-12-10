"use client"

import Link from "next/link"
import { useState } from "react"
import { Star } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ApiError, sendFeedback } from "@/lib/api"

const LABELS = ["Très décevant", "Décevant", "Correct", "Bien", "Excellent"]

export default function AvisPage() {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit() {
    if (rating === 0) {
      setError("Choisissez une note de 1 à 5.")
      return
    }
    setError(null)
    setLoading(true)
    try {
      await sendFeedback(rating, comment.trim() || null)
      setDone(true)
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Impossible d'envoyer votre avis pour le moment.")
    }
    setLoading(false)
  }

  if (done) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-lg border border-border bg-card px-6 py-14 text-center">
        <h1 className="text-3xl font-bold">Merci !</h1>
        <p className="text-muted-foreground">Votre avis nous aide à améliorer VAYONIS.</p>
        <Link href="/dashboard" className={buttonVariants()}>
          Retour au tableau de bord
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold">Votre avis</h1>
        <p className="text-muted-foreground">Dites-nous comment se passe votre expérience avec VAYONIS.</p>
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm text-foreground">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-3">
        <Label id="rating-label">Votre note</Label>
        <div role="radiogroup" aria-labelledby="rating-label" className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} sur 5 : ${LABELS[n - 1]}`}
              onClick={() => setRating(n)}
              className="rounded-full p-1 outline-none transition-transform duration-150 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-primary/30"
            >
              <Star className={`size-9 ${n <= rating ? "fill-primary text-primary" : "text-input"}`} />
            </button>
          ))}
        </div>
        <p className="min-h-5 text-sm text-muted-foreground">{rating ? LABELS[rating - 1] : ""}</p>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="comment">Un commentaire ? (facultatif)</Label>
        <Textarea id="comment" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Ce qui vous plaît, ce qui manque…" />
      </div>

      <div>
        <Button size="lg" loading={loading} onClick={submit}>
          Envoyer mon avis
        </Button>
      </div>
    </div>
  )
}