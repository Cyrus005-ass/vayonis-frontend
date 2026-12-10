"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { ApiError, auth, login } from "@/lib/api"
import { GoogleButton } from "@/components/google-button"

export default function ConnexionPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (auth.getToken()) router.replace("/dashboard")
  }, [router])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(email.trim(), password)
      router.push("/dashboard")
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.status === 401 ? "E-mail ou mot de passe incorrect." : err.message)
      } else {
        setError("Impossible de joindre le serveur. Vérifiez votre connexion.")
      }
      setLoading(false)
    }
  }

  return (
    <main className="auth-split-layout">
      <div className="auth-left-panel">
        <div className="auth-card">
          <span className="section-eyebrow">ESPACE MEMBRE</span>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "24px", marginBottom: "6px" }}>
            Bon retour sur Vayonis
          </h1>
          <p style={{ fontSize: "14px", color: "var(--vs-text-muted)", marginBottom: "20px" }}>
            Connectez-vous pour gérer vos publications et vos performances.
          </p>

          <button type="button" className="btn-google-oauth" onClick={() => {}}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
              <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z" />
              <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.1 7.4 24 12 24z" />
            </svg>
            <span>Continuer avec Google</span>
          </button>

          <div className="auth-divider"><span>ou avec vos identifiants</span></div>

          <form onSubmit={onSubmit} className="space-y-3" noValidate>
            {error ? (
              <p role="alert" className="rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm text-foreground text-center">
                {error}
              </p>
            ) : null}

            <div className="field-group">
              <label htmlFor="loginEmail">Adresse e-mail</label>
              <input
                type="email"
                id="loginEmail"
                placeholder="vous@exemple.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="field-group">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <label htmlFor="loginPass" style={{ marginBottom: 0 }}>Mot de passe</label>
                <Link href="/mot-de-passe-oublie" style={{ fontSize: "12px", color: "var(--vs-accent-primary)", fontWeight: 600 }}>
                  Mot de passe oublié ?
                </Link>
              </div>
              <input
                type="password"
                id="loginPass"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="btn-pill btn-accent" style={{ width: "100%", justifyContent: "center", padding: "12px 20px", marginTop: "6px" }} disabled={loading || !email || !password}>
              <span>Se connecter</span>
            </button>
            <p className="js-form-result form-feedback" style={{ textAlign: "center" }}></p>
          </form>

          <p style={{ textAlign: "center", fontSize: "13px", color: "var(--vs-text-muted)", marginTop: "20px" }}>
            Nouveau sur Vayonis ?{" "}
            <Link href="/inscription" style={{ color: "var(--vs-accent-primary)", fontWeight: 600 }}>
              Créer un compte gratuit
            </Link>
          </p>
        </div>
      </div>

      <aside className="auth-right-visual" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85')" }}>
        <div className="auth-glass-box">
          <span className="section-eyebrow">ANALYTICS EN TEMPS RÉEL</span>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "22px", marginBottom: "10px", color: "var(--vs-text-white)" }}>
            Transformez vos données sociales en décisions claires.
          </h2>
          <p style={{ fontSize: "14px", color: "var(--vs-text-muted)", marginBottom: "0", lineHeight: 1.6 }}>
            Suivez l'engagement de vos campagnes et générez vos rapports clients en un clic.
          </p>
        </div>
      </aside>
    </main>
  )
}
