"use client";

import Link from "next/link";

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[800px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Politique de confidentialité</span>
        </nav>

        <div className="legal-card rounded-3xl p-8 md:p-16 border border-white/10 bg-[#212432] backdrop-blur-sm shadow-2xl">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">PROTECTION DES DONNÉES</span>
          <h1 className="text-3xl font-bold text-white mb-8">Politique de confidentialité</h1>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Responsable de traitement</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                La société VAYONIS est responsable du traitement de vos données personnelles collectées sur le site et la plateforme vayonis.io. Les informations relatives au siège social seront publiées dès leur confirmation définitive.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Données collectées</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Nous collectons les informations que vous nous fournissez directement : nom, adresse e-mail, mot de passe (haché), nom d'entreprise, et les données de connexion à vos comptes sociaux (via OAuth) pour vous permettre de publier du contenu.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Finalités du traitement</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vos données sont utilisées pour : créer et gérer votre compte, publier et programmer du contenu sur vos réseaux sociaux, générer des rapports d'analyse, vous envoyer des communications liées au service, et améliorer notre plateforme.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Base légale</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Le traitement repose sur l'exécution d'un contrat (conditions d'utilisation), votre consentement (marketing, cookies), et notre intérêt légitime (sécurité, amélioration du service).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Destinataires</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vos données peuvent être partagées avec : nos prestataires d'hébergement et d'envoi d'emails, les API des réseaux sociaux (Instagram, TikTok, LinkedIn, etc.) pour la publication, et nos sous-traitants techniques. Aucun transfert vers des pays hors UE sans garanties appropriées.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Durée de conservation</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vos données sont conservées tant que votre compte est actif. Après suppression du compte, elles sont anonymisées ou supprimées dans un délai de 30 jours, sauf obligations légales contraires.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Vos droits</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'opposition, de limitation, de portabilité et de suppression de vos données. Vous pouvez exercer ces droits en nous contactant à <a href="mailto:privacy@vayonis.io" className="text-[#3b82f6] hover:underline">privacy@vayonis.io</a>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">8. Sécurité</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées (chiffrement, HTTPS, contrôles d'accès) pour protéger vos données contre tout accès non autorisé, perte ou divulgation.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">9. Cookies</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Nous utilisons des cookies pour le fonctionnement du site, l'analyse d'audience et le marketing. Consultez notre <Link href="/cookies" className="text-[#3b82f6] hover:text-[#3b82f6]/80">Politique de cookies</Link> pour plus de détails.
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
