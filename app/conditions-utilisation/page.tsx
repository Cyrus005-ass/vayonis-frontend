"use client";

import Link from "next/link";

export default function ConditionsUtilisationPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[800px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Conditions d'utilisation</span>
        </nav>

        <div className="legal-card rounded-3xl p-8 md:p-16 border border-white/10 bg-[#212432] backdrop-blur-sm shadow-2xl">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">MENTIONS LÉGALES</span>
          <h1 className="text-3xl font-bold text-white mb-8">Conditions d'utilisation</h1>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Acceptation des conditions</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                En accédant et en utilisant le site web et la plateforme Vayonis (ci-après « Vayonis »), vous acceptez les présentes conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Description du service</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vayonis est une plateforme SaaS de planification et d'analyse des réseaux sociaux. Elle permet de publier, programmer et analyser du contenu sur plusieurs réseaux sociaux (Instagram, TikTok, LinkedIn, YouTube, Facebook, X).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Comptes utilisateurs</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Pour accéder à certaines fonctionnalités, vous devez créer un compte. Vous êtes responsable de la confidentialité de vos identifiants et de toutes les activités effectuées sous votre compte.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Abonnements et paiement</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vayonis propose des formules d'abonnement payantes. Les paiements sont traités par des prestataires tiers sécurisés. Toute souscription est renouvelable automatiquement sauf résiliation avant la date de renouvellement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Responsabilité</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vayonis s'efforce de fournir un service de qualité mais ne garantit pas une disponibilité ininterrompue. La responsabilité de Vayonis ne peut être engagée en cas d'interruption de service, de perte de données ou de problèmes liés aux API des réseaux sociaux tiers.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Propriété intellectuelle</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Tous les contenus du site Vayonis (textes, images, logos, logiciels) sont la propriété exclusive de VAYONIS ou de ses partenaires. Toute reproduction est interdite sans autorisation écrite préalable.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Données personnelles</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vos données personnelles sont traitées conformément à notre <Link href="/politique-confidentialite" className="text-[#3b82f6] hover:text-[#3b82f6]/80">Politique de confidentialité</Link> et au règlement RGPD.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">8. Résiliation</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Vous pouvez résilier votre abonnement à tout moment depuis votre espace compte. Vayonis se réserve le droit de suspendre ou résilier un compte en cas de non-respect des présentes conditions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">9. Contact</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Pour toute question concernant ces conditions, contactez-nous à <a href="mailto:legal@vayonis.io" className="text-[#3b82f6] hover:underline">legal@vayonis.io</a>.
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
