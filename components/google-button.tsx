"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { ApiError, loginWithGoogle } from "@/lib/api"
import { SymbolLoader } from "@/components/symbol-loader"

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

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
      <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.1 7.4 24 12 24z" />
    </svg>
  )
}

// Bouton « Continuer avec Google » : obtient un jeton d'accès Google côté navigateur,
// puis l'envoie à POST /auth/google. N'affiche rien si NEXT_PUBLIC_GOOGLE_CLIENT_ID est absent.
export function GoogleButton({ label = "Continuer avec Google" }: { label?: string }) {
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
      <div className="flex flex-col gap-2" style={{ marginBottom: "16px" }}>
        <button type="button" className="btn-google-oauth" style={{ marginBottom: 0 }} disabled>
          <GoogleIcon />
          <span>{label}</span>
        </button>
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
    <div className="flex flex-col gap-2" style={{ marginBottom: "16px" }}>
      <button
        type="button"
        className="btn-google-oauth"
        style={{ marginBottom: 0 }}
        onClick={start}
        disabled={loading}
        aria-busy={loading || undefined}
      >
        {loading ? <SymbolLoader className="size-4" /> : <GoogleIcon />}
        <span>{label}</span>
      </button>
      {error ? (
        <p role="alert" className="text-sm text-foreground">
          {error}
        </p>
      ) : null}
    </div>
  )
}