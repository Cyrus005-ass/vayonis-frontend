"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ApiError, loginWithGoogle } from "@/lib/api"

// Types minimaux de Google Identity Services
type TokenResponse = { access_token?: string; error?: string }
type TokenClient = { requestAccessToken: () => void }
declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string
            scope: string
            callback: (response: TokenResponse) => void
            error_callback?: () => void
          }) => TokenClient
        }
      }
    }
  }
}

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
const SCRIPT_SRC = "https://accounts.google.com/gsi/client"

// Bouton « Continuer avec Google » : obtient un jeton d'accès Google côté navigateur,
// puis l'envoie à POST /auth/google. N'affiche rien si NEXT_PUBLIC_GOOGLE_CLIENT_ID est absent.
export function GoogleButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!CLIENT_ID || document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return
    const s = document.createElement("script")
    s.src = SCRIPT_SRC
    s.async = true
    document.head.appendChild(s)
  }, [])

  if (!CLIENT_ID) {
    // En production, on masque le bouton ; en développement, on signale la variable manquante.
    if (process.env.NODE_ENV === "production") return null
    return (
      <div className="flex flex-col gap-2">
        <Button type="button" variant="outline" size="lg" disabled>
          Continuer avec Google
        </Button>
        <p className="text-sm text-muted-foreground">
          Google n&apos;est pas configuré : renseignez NEXT_PUBLIC_GOOGLE_CLIENT_ID dans vayonis-web/.env.local.
        </p>
      </div>
    )
  }
  const clientId = CLIENT_ID

  function start() {
    setError(null)
    if (!window.google) {
      setError("Google n'est pas encore chargé. Réessayez dans un instant.")
      return
    }
    setLoading(true)
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: "openid email profile",
      callback: async (response) => {
        if (!response.access_token) {
          setError("La connexion avec Google a été annulée ou refusée.")
          setLoading(false)
          return
        }
        try {
          await loginWithGoogle(response.access_token)
          router.push("/dashboard")
        } catch (e) {
          setError(e instanceof ApiError ? e.message : "Impossible de joindre le serveur.")
          setLoading(false)
        }
      },
      error_callback: () => {
        setError("La connexion avec Google a été refusée ou interrompue.")
        setLoading(false)
      },
    })
    client.requestAccessToken()
  }

  return (
    <div className="flex flex-col gap-2">
      <Button type="button" variant="outline" size="lg" loading={loading} onClick={start}>
        Continuer avec Google
      </Button>
      {error ? (
        <p role="alert" className="text-sm text-foreground">
          {error}
        </p>
      ) : null}
    </div>
  )
}