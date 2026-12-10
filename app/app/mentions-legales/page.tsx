"use client";

import Link from "next/link";

export default function MentionsLegalesPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[800px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Mentions légales</span>
        </nav>

        <div className="legal-card rounded-3xl p-8 md:p-16 border border-white/10 bg-[#212432] backdrop-blur-sm shadow-2xl">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">INFORMATIONS LÉGALES</span>
          <h1 className="text-3xl font-bold text-white mb-8">Mentions légales</h1>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Éditeur du site</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Le site vayonis.io est édité par la société VAYONIS, immatriculée au RCS de Paris sous le numéro 987 654 321, dont le siège social est situé 48 Avenue de l'Innovation, 75008 Paris.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Directeur de publication</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Le directeur de publication est Clara Vance, en qualité de Head of Product.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Hébergeur</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Le site est hébergé par Vercel, Inc., 3400 Hillview Ave, Palo Alto, CA 94304, États-Unis.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Contact</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Email : <a href="mailto:contact@vayonis.io" className="text-[#3b82f6] hover:underline">contact@vayonis.io</a><br />
                Téléphone : +33 1 86 95 42 10
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Propriété intellectuelle</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                L'ensemble des éléments publiés sur le site (textes, images, graphismes, logo, icônes, sons, logiciels) reste la propriété exclusive de VAYONIS. Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site est interdite sans autorisation écrite préalable.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Limitation de responsabilité</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                VAYONIS ne saurait être tenu responsable des erreurs ou omissions dans les contenus diffusés sur le site, ni des dommages directs ou indirects pouvant résulter de l'accès ou de l'utilisation du site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Droit applicable</h2>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">
                Les présentes mentions légales sont régies par le droit français. En cas de litige, et après tentative de recherche d'une solution amiable, les tribunaux de Paris sont seuls compétents.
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
