"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { ApiError, auth, login } from "@/lib/api"
import { GoogleButton } from "@/components/google-button"
import { Logo } from "@/components/logo"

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
          <Link href="/" aria-label="Accueil VAYONIS" style={{ display: "inline-flex", marginBottom: "24px" }}>
            <Logo variant="auto" className="h-9" />
          </Link>
          <span className="section-eyebrow">ESPACE MEMBRE</span>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "24px", marginBottom: "6px" }}>
            Bon retour sur Vayonis
          </h1>
          <p style={{ fontSize: "14px", color: "var(--vs-text-muted)", marginBottom: "20px" }}>
            Connectez-vous pour gérer vos publications et vos performances.
          </p>

          <GoogleButton />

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
          </form>

          <p style={{ textAlign: "center", fontSize: "13px", color: "var(--vs-text-muted)", marginTop: "20px" }}>
            Nouveau sur Vayonis ?{" "}
            <Link href="/inscription" style={{ color: "var(--vs-accent-primary)", fontWeight: 600 }}>
              Créer un compte gratuit
            </Link>
          </p>
        </div>
      </div>

      <aside className="auth-right-visual">
        <div className="auth-glass-box">
          <Logo variant="blanc" className="h-8" />
          <span className="section-eyebrow" style={{ marginTop: "20px" }}>ANALYTICS EN TEMPS RÉEL</span>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "22px", marginBottom: "10px", color: "#ffffff" }}>
            Transformez vos données sociales en décisions claires.
          </h2>
          <p style={{ fontSize: "14px", color: "#d0d4e4", marginBottom: "0", lineHeight: 1.6 }}>
            Suivez l'engagement de vos campagnes et générez vos rapports clients en un clic.
          </p>
        </div>
      </aside>
    </main>
  )
}
