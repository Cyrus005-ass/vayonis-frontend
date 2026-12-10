"use client";

import Link from "next/link";

const whyFeatures = [
  { num: "01", title: "API Officielles Certifiées", desc: "Zéro risque de shadowban grâce aux connexions API partenaires.", accent: false },
  { num: "02", title: "Workflow Collaboratif", desc: "Rôles granulaires pour rédacteurs, designers et clients.", accent: false },
  { num: "03", title: "Prédictions IA Avancées", desc: "Score de viralité estimé avant même la mise en ligne.", accent: true },
  { num: "04", title: "Support Réactif 24/7", desc: "Accompagnement stratégique par nos experts social media.", accent: false },
];

export function WhyChooseSection() {
  return (
    <section className="why-choose-section py-24 px-6" id="pages">
      <div className="container max-w-[1140px] mx-auto">
        <div className="why-grid grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="why-left">
            <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">POURQUOI VAYONIS</span>
            <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">
              Gardez le Contrôle Depuis <span className="text-accent text-[#3b82f6]">2021</span><br />
              Sur Tous Vos Réseaux
            </h2>
            <p className="section-text text-[#9fa4b8] text-lg mb-8 leading-relaxed">
              Une architecture pensée pour la rapidité d'exécution des agences social media et la clarté stratégique des créateurs de contenu.
            </p>

            <div className="why-features-grid space-y-4">
              {whyFeatures.map((f) => (
                <div key={f.num} className={`why-feature-item rounded-2xl p-5 border border-white/10 bg-[#212432]/30 ${f.accent ? "active border-[#3b82f6]/30" : ""}`}>
                  <div className="why-pill-header flex items-start gap-3 mb-3">
                    <span className={`why-badge-icon inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${f.accent ? "dark bg-[#3b82f6] text-white" : "bg-[#3b82f6]/10 text-[#3b82f6]"}`}>{f.num}</span>
                    <strong className="text-white font-semibold">{f.title}</strong>
                  </div>
                  <p className="text-[#9fa4b8] text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="why-right">
            <div className="why-photo-frame relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl h-[400px]">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=85" alt="Stratégie Social Media" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
