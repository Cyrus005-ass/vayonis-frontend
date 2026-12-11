"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ApiError, auth, register } from "@/lib/api"
import { GoogleButton } from "@/components/google-button"

const PROFILES = [
  { value: "createur", label: "Créateur / Influenceur", desc: "Personal branding & contenu" },
  { value: "community_manager", label: "Community Manager", desc: "Planification & animation" },
  { value: "entreprise", label: "Entreprise / Marque", desc: "Croissance & acquisition" },
  { value: "agence", label: "Agence Digitale", desc: "Gestion multi-clients" },
]
const AGES = ["18 – 24 ans", "25 – 34 ans", "35 – 44 ans", "45 ans et +"]
const GOALS = [
  { value: "temps", label: "Gagner du temps", desc: "Automatiser mes publications" },
  { value: "audience", label: "Développer l'audience", desc: "Publier aux meilleures heures" },
  { value: "ventes", label: "Booster les ventes", desc: "Convertir mes abonnés" },
  { value: "kpis", label: "Analyser les KPIs", desc: "Exporter des rapports clairs" },
]
const PLATFORMS = [
  { value: "instagram", label: "Instagram", desc: "Posts, Carrousels & Reels" },
  { value: "tiktok", label: "TikTok", desc: "Vidéos courtes & tendances" },
  { value: "youtube", label: "YouTube", desc: "Shorts & vidéos longues" },
  { value: "linkedin", label: "LinkedIn", desc: "Personal branding & B2B" },
  { value: "facebook", label: "Facebook", desc: "Pages & communautés" },
  { value: "x", label: "X (Twitter)", desc: "Threads & actualités" },
]

export default function InscriptionPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [profileType, setProfileType] = useState("")
  const [ageRange, setAgeRange] = useState("")
  const [goal, setGoal] = useState("")
  const [platforms, setPlatforms] = useState<string[]>([])
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (auth.getToken()) router.replace("/dashboard")
  }, [router])

  function validateStep0() {
    const next: typeof errors = {}
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Saisissez une adresse e-mail valide."
    if (password.length < 8) next.password = "8 caractères minimum."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setServerError(null)
    if (step === 0) {
      if (validateStep0()) setStep(1)
      return
    }
    if (step === 1) {
      setStep(2)
      return
    }
    setLoading(true)
    try {
      await register({
        email: email.trim(),
        password,
        full_name: fullName.trim() || null,
        onboarding: {
          profile_type: profileType || null,
          age_range: ageRange || null,
          goal: goal || null,
          current_platforms: platforms,
        },
      })
      router.push("/dashboard")
    } catch (err) {
      if (err instanceof ApiError && err.status === 400) {
        setServerError("Cette adresse e-mail est déjà utilisée.")
        setStep(0)
      } else if (err instanceof ApiError) {
        setServerError(err.message)
      } else {
        setServerError("Impossible de joindre le serveur. Vérifiez votre connexion.")
      }
      setLoading(false)
    }
  }

  const togglePlatform = (v: string) =>
    setPlatforms((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]))

  const stepLabels = [
    { title: "Créer votre compte", text: "Quelques secondes suffisent pour commencer." },
    { title: "Parlez-nous de vous", text: "Facultatif : cela nous aide à personnaliser VAYONIS." },
    { title: "Où publiez-vous ?", text: "Choisissez les réseaux que vous utilisez déjà." },
  ]

  return (
    <main className="auth-split-layout">
      <div className="auth-left-panel">
        <div className="auth-card">
          <form onSubmit={onSubmit} className="space-y-5" noValidate>
            {serverError ? (
              <p role="alert" className="rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm text-foreground text-center">
                {serverError}
              </p>
            ) : null}

            {step === 0 && (
              <>
                <span className="section-eyebrow">COMMENCER GRATUITEMENT</span>
                <h1 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "24px", marginBottom: "6px" }}>
                  Créer votre compte Vayonis
                </h1>
                <p style={{ fontSize: "14px", color: "var(--vs-text-muted)", marginBottom: "20px" }}>
                  Configurez votre espace social media en moins de 2 minutes.
                </p>

                <button type="button" className="btn-google-oauth" onClick={() => {}}>
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.5H12v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                    <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z" />
                    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.1 7.4 24 12 24z" />
                  </svg>
                  <span>S'inscrire avec Google</span>
                </button>

                <div className="auth-divider"><span>ou avec votre adresse e-mail</span></div>

                <div className="field-group">
                  <label htmlFor="regFullname">Nom complet</label>
                  <input
                    type="text"
                    id="regFullname"
                    placeholder="Ex: Amina Mensah"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="regEmail">Adresse e-mail</label>
                  <input
                    type="email"
                    id="regEmail"
                    placeholder="amina@studio.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="regPassword">Mot de passe</label>
                  <input
                    type="password"
                    id="regPassword"
                    minLength={8}
                    placeholder="8 caractères minimum"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn-pill btn-accent" style={{ width: "100%", justifyContent: "center", padding: "12px 20px", marginTop: "6px" }} disabled={loading}>
                  <span>Continuer vers la configuration</span>
                </button>
                <p style={{ fontSize: "12px", color: "var(--vs-text-muted)", textAlign: "center", marginTop: "14px" }}>
                  En créant un compte, vous acceptez nos{" "}
                  <Link href="/conditions-utilisation" style={{ color: "var(--vs-accent-primary)" }}>CGU</Link>{" "}
                  et notre{" "}
                  <Link href="/politique-confidentialite" style={{ color: "var(--vs-accent-primary)" }}>Politique de confidentialité</Link>.
                </p>
              </>
            )}

            {step === 1 && (
              <AnimatePresence mode="wait">
                <motion.div
                  key="ob1"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-5"
                >
                  <span className="section-eyebrow">ÉTAPE 1 SUR 4</span>
                  <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "21px", marginBottom: "6px" }}>
                    Quel est votre type de profil ?
                  </h2>
                  <p style={{ fontSize: "13px", color: "var(--vs-text-muted)", marginBottom: "16px" }}>
                    Nous personnalisons votre tableau de bord selon votre activité.
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                    {PROFILES.map((p) => (
                      <div
                        key={p.value}
                        onClick={() => setProfileType(p.value)}
                        className={`choice-tile border rounded-xl p-3 cursor-pointer transition-colors ${profileType === p.value ? "border-accent-primary bg-accent-glow" : ""}`}
                      >
                        <strong>{p.label}</strong>
                        <br />
                        <span style={{ fontSize: "12px", color: "var(--vs-text-muted)" }}>{p.desc}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn-pill btn-accent"
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={() => setStep(2)}
                    disabled={!profileType}
                  >
                    <span>Étape suivante</span>
                  </button>
                </motion.div>
              </AnimatePresence>
            )}

            {step === 2 && (
              <AnimatePresence mode="wait">
                <motion.div
                  key="ob2"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-5"
                >
                  <span className="section-eyebrow">ÉTAPE 2 SUR 4</span>
                  <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "21px", marginBottom: "6px" }}>
                    Quelle est votre tranche d'âge ?
                  </h2>
                  <p style={{ fontSize: "13px", color: "var(--vs-text-muted)", marginBottom: "16px" }}>
                    Pour adapter nos recommandations éditoriales et formats.
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                    {AGES.map((a) => (
                      <div
                        key={a}
                        onClick={() => setAgeRange(a)}
                        className={`choice-tile border rounded-xl p-3 cursor-pointer transition-colors ${ageRange === a ? "border-accent-primary bg-accent-glow" : ""}`}
                      >
                        <strong>{a}</strong>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
                    <button type="button" className="btn-pill" style={{ borderColor: "var(--vs-border-subtle)", color: "var(--vs-text-white)", background: "transparent", flex: 1, justifyContent: "center" }} onClick={() => setStep(1)}>
                      <span>← Retour</span>
                    </button>
                    <button type="button" className="btn-pill btn-accent" style={{ flex: 1, justifyContent: "center" }} disabled={!ageRange} onClick={() => setStep(3)}>
                      <span>Suivant</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}

            {step === 3 && (
              <AnimatePresence mode="wait">
                <motion.div
                  key="ob3"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-5"
                >
                  <span className="section-eyebrow">ÉTAPE 3 SUR 4</span>
                  <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "21px", marginBottom: "6px" }}>
                    Quel est votre objectif principal ?
                  </h2>
                  <p style={{ fontSize: "13px", color: "var(--vs-text-muted)", marginBottom: "16px" }}>
                    Sélectionnez votre priorité sur Vayonis.
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                    {GOALS.map((g) => (
                      <div
                        key={g.value}
                        onClick={() => setGoal(g.value)}
                        className={`choice-tile border rounded-xl p-3 cursor-pointer transition-colors ${goal === g.value ? "border-accent-primary bg-accent-glow" : ""}`}
                      >
                        <strong>{g.label}</strong>
                        <br />
                        <span style={{ fontSize: "12px", color: "var(--vs-text-muted)" }}>{g.desc}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
                    <button type="button" className="btn-pill" style={{ borderColor: "var(--vs-border-subtle)", color: "var(--vs-text-white)", background: "transparent", flex: 1, justifyContent: "center" }} onClick={() => setStep(2)}>
                      <span>← Retour</span>
                    </button>
                    <button type="button" className="btn-pill btn-accent" style={{ flex: 1, justifyContent: "center" }} disabled={!goal} onClick={() => setStep(4)}>
                      <span>Suivant</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}

            {step === 4 && (
              <AnimatePresence mode="wait">
                <motion.div
                  key="ob4"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-5"
                >
                  <span className="section-eyebrow">ÉTAPE 4 SUR 4</span>
                  <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "21px", marginBottom: "6px" }}>
                    Quels réseaux utilisez-vous ?
                  </h2>
                  <p style={{ fontSize: "13px", color: "var(--vs-text-muted)", marginBottom: "16px" }}>
                    Sélection multiple possible pour préparer vos connexions.
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                    {PLATFORMS.map((pl) => {
                      const selected = platforms.includes(pl.value)
                      return (
                        <div
                          key={pl.value}
                          onClick={() => togglePlatform(pl.value)}
                          className={`choice-tile border rounded-xl p-3 cursor-pointer transition-colors ${selected ? "border-accent-primary bg-accent-glow" : ""}`}
                        >
                          <strong>{pl.label}</strong>
                          <br />
                          <span style={{ fontSize: "12px", color: "var(--vs-text-muted)" }}>{pl.desc}</span>
                        </div>
                      )
                    })}
                  </div>
                  <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
                    <button type="button" className="btn-pill" style={{ borderColor: "var(--vs-border-subtle)", color: "var(--vs-text-white)", background: "transparent", flex: 1, justifyContent: "center" }} onClick={() => setStep(3)}>
                      <span>← Retour</span>
                    </button>
                    <button type="submit" className="btn-pill btn-accent" style={{ flex: 1, justifyContent: "center" }} disabled={loading}>
                      <span>Terminer</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </form>

          <p style={{ textAlign: "center", fontSize: "13px", color: "var(--vs-text-muted)", marginTop: "20px" }}>
            Déjà un compte ?{" "}
            <Link href="/connexion" style={{ color: "var(--vs-accent-primary)", fontWeight: 600 }}>
              Se connecter
            </Link>
          </p>
        </div>
      </div>

      <aside className="auth-right-visual" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85')" }}>
        <div className="auth-glass-box">
          <span className="section-eyebrow">CRÉEZ. PUBLIEZ. RAYONNEZ.</span>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: "22px", marginBottom: "10px", color: "var(--vs-text-white)" }}>
            La plateforme qui crée, publie et surveille vos réseaux sociaux.
          </h2>
          <p style={{ fontSize: "14px", color: "var(--vs-text-muted)", marginBottom: "0", lineHeight: 1.6 }}>
            Rejoignez les créateurs et agences qui centralisent leur calendrier éditorial et leurs statistiques sur Vayonis.
          </p>
        </div>
      </aside>
    </main>
  )
}
