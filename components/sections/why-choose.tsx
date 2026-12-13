"use client";

import Link from "next/link";
import Image from "next/image";

const whyFeatures = [
  { num: "01", title: "Connexions officielles", desc: "Connectez vos comptes via les connexions proposées par chaque plateforme.", accent: false },
  { num: "02", title: "Workflow Collaboratif", desc: "Rôles granulaires pour rédacteurs, designers et clients.", accent: false },
  { num: "03", title: "Suggestions IA", desc: "Des suggestions de créneaux et de formats pour préparer vos publications.", accent: true },
  { num: "04", title: "Support réactif", desc: "Accompagnement par notre équipe, joignable depuis la plateforme.", accent: false },
];

export function WhyChooseSection() {
  return (
    <section className="why-choose-section py-24 px-6" id="pages">
      <div className="container max-w-[1140px] mx-auto">
        <div className="why-grid grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="why-left">
            <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">POURQUOI VAYONIS</span>
            <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">
              Gardez le Contrôle<br />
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
              <Image
                src="/images/pourquoi.webp"
                alt="Équipe collaborant autour d'un écran pendant une réunion de travail"
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
