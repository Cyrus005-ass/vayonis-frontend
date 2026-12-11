"use client";

import Link from "next/link";
import { useState } from "react";
import { ApiError, sendFeedback } from "@/lib/api";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [plan, setPlan] = useState("");
  [company, setCompany];
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      // Utilisation de l'endpoint feedback pour stocker le message de contact
      await sendFeedback(5, `Contact depuis le site web — Nom: ${name}, Email: ${email}, Entreprise: ${company}, Forfait: ${plan}, Message: ${message}`);
      setFeedback({ type: "success", text: "Votre message a été envoyé avec succès ! Nous vous répondrons sous 2 heures." });
      setName("");
      setEmail("");
      setCompany("");
      setPlan("");
      setMessage("");
    } catch (err) {
      setFeedback({ type: "error", text: err instanceof ApiError ? err.message : "Impossible d'envoyer le message. Réessayez." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[1140px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Contact</span>
        </nav>

        <div className="contact-grid-2 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="contact-info-side space-y-8">
            <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">CONTACTEZ-NOUS</span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Parlons de Votre<br />
              Stratégie Digitale
            </h1>
            <p className="text-[#9fa4b8] text-lg mb-8 leading-relaxed">
              Une question sur nos offres, une démo personnalisée ou une intégration API sur mesure ? Notre équipe vous répond sous 2 heures.
            </p>

            <div className="contact-cards-list space-y-4">
              {[
                { icon: "📍", title: "Siège & Studio", text: "48 Avenue de l'Innovation, 75008 Paris" },
                { icon: "✉️", title: "Email Direct", text: "contact@vayonis.io" },
                { icon: "📞", title: "Assistance Commerciale", text: "+33 1 86 95 42 10" },
              ].map((c, i) => (
                <div key={i} className="contact-mini-card flex items-start gap-4 p-6 rounded-2xl border border-white/10 bg-[#212432]/30 backdrop-blur-sm hover:border-[#3b82f6]/50 transition-colors">
                  <span className="contact-badge text-2xl flex-shrink-0">{c.icon}</span>
                  <div>
                    <strong className="text-white text-sm block">{c.title}</strong>
                    <span className="text-xs text-[#9fa4b8]">{c.text}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-[#212432]/30">
              <div className="w-10 h-10 rounded-full bg-[#3b82f6]/20 flex items-center justify-center text-[#3b82f6] font-bold">
                💬
              </div>
              <div>
                <strong className="text-white text-sm block">Démo en direct</strong>
                <span className="text-xs text-[#9fa4b8]">Réservez une démonstration personnalisée de 30 minutes.</span>
              </div>
            </div>
          </div>

          <form className="contact-form-card rounded-3xl p-8 border border-white/10 bg-[#212432]/30 backdrop-blur-sm" onSubmit={onSubmit}>
            {feedback && (
              <div className={`mb-6 p-4 rounded-xl text-sm ${feedback.type === "success" ? "bg-green-500/10 border border-green-500/20 text-green-400" : "bg-red-500/10 border border-red-500/20 text-red-400"}`}>
                {feedback.text}
              </div>
            )}
            <h2 className="text-2xl font-bold text-white mb-8">Envoyez-nous un Message</h2>
            <div className="form-row-2 grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="field-group">
                <label className="block text-xs font-medium text-[#9fa4b8] mb-2 uppercase tracking-wider">Nom complet</label>
                <input
                  type="text"
                  placeholder="Ex: Amina Mensah"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]"
                />
              </div>
              <div className="field-group">
                <label className="block text-xs font-medium text-[#9fa4b8] mb-2 uppercase tracking-wider">Email professionnel</label>
                <input
                  type="email"
                  placeholder="amina@studio.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]"
                />
              </div>
            </div>
            <div className="form-row-2 grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="field-group">
                <label className="block text-xs font-medium text-[#9fa4b8] mb-2 uppercase tracking-wider">Entreprise / Compte @handle</label>
                <input
                  type="text"
                  placeholder="@monagence"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]"
                />
              </div>
              <div className="field-group">
                <label className="block text-xs font-medium text-[#9fa4b8] mb-2 uppercase tracking-wider">Intérêt</label>
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]"
                >
                  <option value="">Sélectionner une option</option>
                  <option value="pro">Forfait Pro (49€/mois)</option>
                  <option value="starter">Forfait Créateur (19€/mois)</option>
                  <option value="agency">Forfait Agence (119€/mois)</option>
                  <option value="demo">Demande de Démo Live</option>
                </select>
              </div>
            </div>
            <div className="field-group mb-6">
              <label className="block text-xs font-medium text-[#9fa4b8] mb-2 uppercase tracking-wider">Votre message</label>
              <textarea
                rows={5}
                placeholder="Décrivez vos objectifs social media..."
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]"
              />
            </div>
            <button type="submit" className="btn-pill btn-accent w-full flex items-center justify-center gap-3 px-6 py-4 text-sm font-semibold" disabled={loading}>
              {loading ? "Envoi en cours..." : "Envoyer la Demande"}
              <span className="btn-circle-icon w-5 h-5 text-[10px]">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
