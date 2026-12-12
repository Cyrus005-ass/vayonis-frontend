"use client";

import Link from "next/link";

export function AboutSection() {
  return (
    <section className="about-section py-24 px-6" id="about">
      <div className="container max-w-[1140px] mx-auto">
        <div className="about-grid grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="about-media relative">
            <div className="about-photo-frame relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=85" alt="Équipe Social Media Vayonis" className="w-full h-auto block" />
            </div>
            <div className="experience-stamp absolute -bottom-6 -left-6 flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-3 rounded-2xl backdrop-blur-md">
              <div className="stamp-inner text-center">
                <span className="stamp-years block text-2xl font-bold text-[#3b82f6]">99.9%</span>
                <span className="stamp-text block text-xs text-[#9fa4b8]">UPTIME &amp; PRÉCISION IA</span>
              </div>
            </div>
          </div>

          <div className="about-content flex flex-col justify-center lg:justify-start">
            <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">À PROPOS DE VAYONIS</span>
            <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">
              La Révolution SaaS Pour Les<br />
              Community <span className="text-accent text-[#3b82f6]">Managers.</span>
            </h2>
            <p className="section-text text-[#9fa4b8] text-lg mb-8 leading-relaxed">
              Conçu pour les créateurs ambitieux, agences et marques digitales : centralisez vos calendriers éditoriaux,
              vos rapports d'audience et vos validations clients en un seul espace fluide.
            </p>

            <div className="about-tabs flex gap-2 mb-6">
              <button className="about-tab px-4 py-2 rounded-lg border border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6] font-medium text-sm active">Notre Mission</button>
              <button className="about-tab px-4 py-2 rounded-lg border border-white/10 text-[#9fa4b8] font-medium text-sm hover:border-[#3b82f6]/50">Notre Vision</button>
              <button className="about-tab px-4 py-2 rounded-lg border border-white/10 text-[#9fa4b8] font-medium text-sm hover:border-[#3b82f6]/50">Technologie</button>
            </div>

            <div className="about-tab-body mb-8">
              <ul className="about-checklist space-y-4">
                <li className="flex items-start gap-3">
                  <span className="check-dot text-[#3b82f6] font-bold mt-0.5">✓</span>
                  Publication multi-plateforme synchronisée au millième
                </li>
                <li className="flex items-start gap-3">
                  <span className="check-dot text-[#3b82f6] font-bold mt-0.5">✓</span>
                  Détection IA des meilleurs créneaux horaires d'audience
                </li>
                <li className="flex items-start gap-3">
                  <span className="check-dot text-[#3b82f6] font-bold mt-0.5">✓</span>
                  Rapports analytiques PDF exportables en 1 clic
                </li>
              </ul>

              <div className="founder-badge-card mt-6 flex items-start gap-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="Directrice Produit" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <strong className="text-white font-semibold">Clara Vance</strong>
                  <span className="text-xs text-[#9fa4b8] block">Head of Product</span>
                </div>
              </div>
            </div>

            <p className="about-highlight-note flex items-center gap-2 text-[#9fa4b8] text-sm mb-8">
              <span className="text-[#3b82f6] font-bold">+12 heures économisées</span> chaque semaine par community manager sur la gestion quotidienne.
            </p>

            <div className="about-footer-actions flex flex-wrap gap-4">
              <Link href="#services" className="btn-pill btn-accent px-6 py-3 text-sm font-semibold">
                <span>Explorer la Plateforme</span>
                <span className="btn-circle-icon w-5 h-5 text-[10px]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </Link>
              <div className="call-us-box flex items-center gap-2 px-4 py-3 rounded-xl bg-[#11131b] border border-white/10">
                <span className="call-icon text-[#3b82f6]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </span>
                <div>
                  <small className="text-[#9fa4b8] block">Support Dédié 24/7</small>
                  <strong className="text-white text-sm">hello@vayonis.io</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container partner-strip-wrap mt-16">
          <div className="partner-strip-divider flex items-center gap-4 border-t border-white/10 pt-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#9fa4b8]">INTÉGRATIONS NATIVES &amp; PARTENAIRES</span>
          </div>
          <div className="partner-logos-row flex flex-wrap justify-center gap-6 mt-6">
            {["INSTAGRAM", "TIKTOK PRO", "LINKEDIN", "YOUTUBE", "X / THREADS"].map((p, i) => (
              <div key={i} className={`partner-logo px-4 py-2 rounded-lg border border-white/10 text-xs font-medium uppercase tracking-wider ${i === 1 ? "active bg-[#3b82f6]/10 text-[#3b82f6]" : "text-[#9fa4b8] hover:text-[#3b82f6] hover:border-[#3b82f6]/50 transition-colors"}`}>
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
