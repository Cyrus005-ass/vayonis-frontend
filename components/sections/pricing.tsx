"use client";

import Link from "next/link";

const plans = [
  { badge: "CRÉATEUR", price: "19€", period: "/mois", desc: "Idéal pour les influenceurs solo et créateurs de contenu en croissance.", features: ["5 Comptes Sociaux Connectés", "150 Publications Planifiées / mois", "Analytics de base & Meilleurs horaires", "50 Crédits Copywriting IA"], btn: "Commencer", variant: "dark-outline", featured: false },
  { badge: "POPULAIRE • PRO", price: "49€", period: "/mois", desc: "Pour les community managers freelances et marques ambitieuses.", features: ["15 Comptes Sociaux Illimités", "Publications & Reels Illimités", "Rapports PDF Marque Blanche", "Studio IA Illimité + Boîte Unifiée"], btn: "Essai Gratuit 14 Jours", variant: "white", featured: true },
  { badge: "AGENCE", price: "119€", period: "/mois", desc: "Conçu pour les équipes social media et agences multi-clients.", features: ["50+ Comptes Sociaux & Espaces", "Workflow d'approbation client", "10 Utilisateurs & Permissions", "Account Manager dédié 24/7"], btn: "Contacter l'Équipe", variant: "dark-outline", featured: false },
];

export function PricingSection() {
  return (
    <section className="pricing-section py-24 px-6" id="pricing">
      <div className="container max-w-[1140px] mx-auto">
        <div className="section-header-center text-center mb-16">
          <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">TARIFS TRANSPARENTS</span>
          <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">Choisissez Votre Plan Vayonis</h2>
        </div>

        <div className="pricing-grid-3 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((p) => (
            <div key={p.badge} className={`pricing-card rounded-3xl p-8 border border-white/10 bg-[#212432]/30 backdrop-blur-sm relative ${p.featured ? "featured-accent border-[#3b82f6]/30 shadow-[0_0_40px_rgba(59,130,246,0.2)]" : ""}`}>
              <span className={`plan-badge inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 ${p.featured ? "dark bg-[#3b82f6] text-white" : "bg-white/10 text-[#9fa4b8] border border-white/10"}`}>{p.badge}</span>
              <h3 className="plan-price text-4xl font-bold text-white mb-1">{p.price}<span className="text-lg text-[#9fa4b8] font-normal">{p.period}</span></h3>
              <p className="plan-desc text-[#9fa4b8] text-sm mb-8">{p.desc}</p>
              <ul className="plan-features space-y-3 mb-8">
                {p.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#c7ccd8]">
                    <span className="w-1 h-1 rounded-full bg-[#3b82f6] mt-2 flex-shrink-0" />
                    ✓ {f}
                  </li>
                ))}
              </ul>
              <a href="/contact" className={`btn-pill ${p.variant === "white" ? "btn-white" : "btn-dark-outline"} w-full flex items-center justify-center gap-3 px-6 py-3 text-sm font-semibold ${p.variant === "white" ? "text-[#181a24]" : "text-[#181a24] bg-[#f3f5f9]"}`}>
                <span>{p.btn}</span>
                <span className="btn-circle-icon accent w-5 h-5 text-[10px] bg-[#3b82f6] text-white">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
