"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[1140px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">À propos</span>
        </nav>

        <div className="about-grid grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="about-media relative">
            <div className="about-photo-frame relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl h-[500px]">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85" alt="Équipe Social Media Vayonis" className="w-full h-full object-cover" />
            </div>
            <div className="experience-stamp absolute -bottom-8 -left-8 flex items-center gap-3 bg-[#212432] border border-white/20 px-5 py-4 rounded-2xl backdrop-blur-md shadow-xl z-10">
              <div className="stamp-inner text-center">
                <span className="stamp-years block text-3xl font-bold text-[#3b82f6]">99.9%</span>
                <span className="stamp-text block text-xs font-medium text-[#9fa4b8]">UPTIME &amp;<br />PRÉCISION IA</span>
              </div>
            </div>
          </div>

          <div className="about-content flex flex-col justify-center lg:justify-start">
            <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">À PROPOS DE VAYONIS</span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              La Révolution SaaS Pour Les<br />
              Community <span className="text-[#3b82f6]">Managers.</span>
            </h1>
            <p className="text-[#9fa4b8] text-lg mb-10 leading-relaxed max-w-lg">
              Conçu pour les créateurs ambitieux, agences et marques digitales : centralisez vos calendriers éditoriaux,
              vos rapports d'audience et vos validations clients en un seul espace fluide.
            </p>

            <div className="about-tabs flex gap-2 mb-10">
              <button className="about-tab px-5 py-2.5 rounded-xl border border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6] font-medium text-sm active">Notre Mission</button>
              <button className="about-tab px-5 py-2.5 rounded-xl border border-white/10 text-[#9fa4b8] font-medium text-sm hover:border-[#3b82f6]/50 hover:text-white transition-colors">Notre Vision</button>
              <button className="about-tab px-5 py-2.5 rounded-xl border border-white/10 text-[#9fa4b8] font-medium text-sm hover:border-[#3b82f6]/50 hover:text-white transition-colors">Technologie</button>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#3b82f6]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#3b82f6] font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Publication multi-plateforme</h3>
                  <p className="text-[#9fa4b8] text-sm leading-relaxed">Synchronisez et publiez simultanément sur Instagram, TikTok, LinkedIn, YouTube, Facebook et X depuis un seul tableau de bord.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#3b82f6]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#3b82f6] font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Détection IA des créneaux</h3>
                  <p className="text-[#9fa4b8] text-sm leading-relaxed">Notre moteur IA analyse l'activité de votre audience pour publier au moment où l'engagement est maximal.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#3b82f6]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#3b82f6] font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Rapports PDF marque blanche</h3>
                  <p className="text-[#9fa4b8] text-sm leading-relaxed">Générez des rapports analytiques personnalisés avec votre logo en un clic pour impressionner vos clients.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="founder-badge-card flex items-start gap-4">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80" alt="Clara Vance, Head of Product" className="w-16 h-16 rounded-full object-cover shadow-lg" />
                <div>
                  <strong className="text-white font-semibold text-lg">Clara Vance</strong>
                  <span className="text-[#3b82f6] font-medium text-sm block">Head of Product</span>
                  <p className="text-[#9fa4b8] text-sm mt-2 leading-relaxed">« Nous avons construit Vayonis pour que chaque créateur puisse se concentrer sur son contenu, pas sur la logistique de publication. »</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-12">
          <div className="partner-strip-divider flex items-center justify-between gap-4 pb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#9fa4b8]">INTÉGRATIONS NATIVES &amp; PARTENAIRES</span>
          </div>
          <div className="partner-logos-row flex justify-center gap-8 flex-wrap">
            {["INSTAGRAM", "TIKTOK PRO", "LINKEDIN", "YOUTUBE", "X / THREADS", "FACEBOOK"].map((p, i) => (
              <div key={i} className={`partner-logo px-6 py-3 rounded-2xl border border-white/10 text-sm font-medium uppercase tracking-wider ${i === 1 ? "active bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/30" : "text-[#9fa4b8] hover:text-[#3b82f6] hover:border-[#3b82f6]/50 transition-colors"}`}>
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
