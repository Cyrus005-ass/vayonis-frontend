"use client";

import Link from "next/link";

export default function CookiesPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[800px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Politique de cookies</span>
        </nav>

        <div className="legal-card rounded-3xl p-8 md:p-16 border border-white/10 bg-[#212432] backdrop-blur-sm shadow-2xl">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">COOKIES & TECHNOLOGIES SIMILAIRES</span>
          <h1 className="text-3xl font-bold text-white mb-8">Politique de cookies</h1>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Qu'est-ce qu'un cookie ?</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, tablette, mobile) lors de la visite d'un site. Il permet de stocker des informations relatives à votre navigation et de vous reconnaître lors de vos visites ultérieures.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Cookies utilisés sur Vayonis</h2>
              <table className="w-full text-left text-sm text-[#9fa4b8] border-collapse">
                <thead>
                  <tr className="border-b border-white/10 mb-4">
                    <th className="pb-3 font-bold text-white">Catégorie</th>
                    <th className="pb-3 font-bold text-white">Finalité</th>
                    <th className="pb-3 font-bold text-white">Durée</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/10">
                    <td className="py-3 font-medium text-white">Techniques (nécessaires)</td>
                    <td className="py-3">Fonctionnement du site, authentification, sécurité</td>
                    <td className="py-3">Session à 1 an</td>
                  </tr>
                  <tr className="border-b border-white/10">
                    <td className="py-3 font-medium text-white">Préférences</td>
                    <td className="py-3">Thème clair/sombre, langue, paramètres d'affichage</td>
                    <td className="py-3">6 mois</td>
                  </tr>
                  <tr className="border-b border-white/10">
                    <td className="py-3 font-medium text-white">Analytics & performance</td>
                    <td className="py-3">Mesure d'audience, amélioration du service</td>
                    <td className="py-3">13 mois</td>
                  </tr>
                  <tr className="border-b border-white/10">
                    <td className="py-3 font-medium text-white">Marketing</td>
                    <td className="py-3">Campagnes publicitaires, recommandations personnalisées</td>
                    <td className="py-3">13 mois</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Gestion de vos préférences</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vous pouvez accepter ou refuser les cookies non essentiels à tout moment via le bandeau de gestion des cookies affiché lors de votre première visite. Vous pouvez également configurer votre navigateur pour refuser les cookies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Cookies tiers</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Certains services tiers (Google Analytics, réseaux sociaux) peuvent déposer leurs propres cookies. Nous vous invitons à consulter leurs politiques de confidentialité respectives pour plus d'informations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Contact</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Pour toute question concernant notre politique de cookies, contactez-nous à <a href="mailto:privacy@vayonis.io" className="text-[#3b82f6] hover:underline">privacy@vayonis.io</a>.
              </p>
            </section>
          </div>

          <p className="mt-12 pt-8 border-t border-white/10 text-xs text-[#6b7280] text-center">
            Dernière mise à jour : 14 novembre 2026 · © 2026 VAYONIS. Tous droits réservés.
          </p>
        </div>
      </section>
    </main>
  );
}
