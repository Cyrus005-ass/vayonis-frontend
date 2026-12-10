"use client";

import Link from "next/link";
import { useState } from "react";
import { sendFeedback } from "@/lib/api";

export default function SuppressionDonneesPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      await sendFeedback(5, `Demande de suppression des données (RGPD) — Email: ${email}`);
      setFeedback({ type: "success", text: "Votre demande de suppression a été enregistrée. Nous traiterons votre requête dans les plus brefs délais conformément au RGPD." });
      setEmail("");
    } catch (err) {
      setFeedback({ type: "error", text: "Impossible d'envoyer la demande. Réessayez plus tard." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[800px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Suppression des données</span>
        </nav>

        <div className="legal-card rounded-3xl p-8 md:p-16 border border-white/10 bg-[#212432] backdrop-blur-sm shadow-2xl">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">DROIT À L'OUBLI (RGPD)</span>
          <h1 className="text-3xl font-bold text-white mb-6">Suppression de vos données personnelles</h1>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">Vos droits</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Conformément au Règlement Général sur la Protection des Données (RGPD), vous avez le droit de demander la suppression de l'ensemble de vos données personnelles détenues par Vayonis. Cette demande est irréversible : une fois vos données supprimées, votre compte et toutes les publications associées seront définitivement perdus.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">Ce qui sera supprimé</h2>
              <ul className="list-disc list-inside text-[#9fa4b8] text-sm space-y-2 mb-4">
                <li>Votre profil utilisateur (nom, email, photo de profil)</li>
                <li>Vos publications programmées et publiées</li>
                <li>Vos connexions aux réseaux sociaux (tokens OAuth)</li>
                <li>Vos rapports et analytics générés</li>
                <li>Votre historique de facturation (sauf obligations légales de conservation)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">Délai de traitement</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Votre demande sera traitée dans un délai de 30 jours maximum. Vous recevrez une confirmation par e-mail une fois la suppression effectuée.
              </p>
            </section>

            {feedback && (
              <div className={`p-4 rounded-xl text-sm ${feedback.type === "success" ? "bg-green-500/10 border border-green-500/20 text-green-400" : "bg-red-500/10 border border-red-500/20 text-red-400"}`}>
                {feedback.text}
              </div>
            )}

            <form className="space-y-4" onSubmit={onSubmit}>
              <div className="field-group">
                <label htmlFor="deleteEmail" className="block text-xs font-medium text-[#9fa4b8] mb-2 uppercase tracking-wider">Adresse e-mail de votre compte</label>
                <input
                  type="email"
                  id="deleteEmail"
                  placeholder="vous@exemple.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]"
                />
              </div>

              <button type="submit" className="btn-pill w-full flex items-center justify-center gap-3 px-6 py-4 text-sm font-semibold border border-destructive text-destructive hover:bg-destructive/10" disabled={loading}>
                {loading ? "Envoi en cours..." : "Demander la suppression de mes données"}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-[#9fa4b8]">
              Vous avez des questions ? Contactez notre délégué à la protection des données :{" "}
              <a href="mailto:dpo@vayonis.io" className="text-[#3b82f6] hover:underline">dpo@vayonis.io</a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
