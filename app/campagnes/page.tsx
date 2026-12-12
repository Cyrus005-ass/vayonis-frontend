"use client";

import Link from "next/link";

const projects = [
  { category: "Instagram", title: "Carrousels & Reels planifiés", desc: "Préparez vos posts et reels Instagram depuis votre calendrier éditorial.", featured: false },
  { category: "LinkedIn", title: "Publications professionnelles", desc: "Soignez votre présence LinkedIn avec des contenus programmés à l'avance.", featured: false },
  { category: "TikTok", title: "Vidéos courtes programmées", desc: "Planifiez vos vidéos TikTok et gardez le rythme de publication.", featured: false },
  { category: "Instagram", title: "Un calendrier pour tous vos comptes", desc: "Centralisez vos publications multi-réseaux dans un seul espace.", featured: true },
  { category: "YouTube", title: "Shorts & vidéos longues", desc: "Préparez vos Shorts et vos vidéos YouTube depuis le même outil.", featured: false },
  { category: "TikTok", title: "Séries de contenus courts", desc: "Organisez vos séries TikTok et leurs déclinaisons par réseau.", featured: false },
  { category: "YouTube", title: "Suivi de comptes multiples", desc: "Gardez une vue d'ensemble sur vos comptes et leurs performances.", featured: false },
];

export default function CampagnesPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[1140px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Cas d’usage</span>
        </nav>

        <div className="text-center mb-16">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">CAS D'USAGE</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ce que vous pouvez publier<br />
            avec Vayonis
          </h1>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Carrousels, reels, vidéos courtes et publications professionnelles : préparez vos contenus par réseau, depuis un seul calendrier.
          </p>
        </div>

        <div className="project-filters flex flex-wrap justify-center gap-3 mb-12">
          {["Tous", "Instagram", "TikTok", "LinkedIn", "YouTube"].map((f) => (
            <button key={f} className={`filter-btn px-5 py-2.5 rounded-xl border border-white/10 text-xs font-medium uppercase tracking-wider transition-colors ${f === "Tous" ? "bg-[#3b82f6] text-white border-[#3b82f6]" : "text-[#9fa4b8] hover:text-[#3b82f6] hover:border-[#3b82f6]/50"}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="projects-mosaic-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div key={i} className={`project-item relative rounded-3xl overflow-hidden border border-white/10 group ${p.featured ? "featured-project" : ""}`}>
              <div aria-hidden className="w-full aspect-[4/3] bg-gradient-to-br from-[#3b82f6]/50 via-[#212432] to-[#11131b]" />
              <div className="absolute inset-0 bg-black/60 flex flex-col items-end justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-bold uppercase tracking-wider text-[#3b82f6] mb-2">{p.category}</span>
                <h4 className="text-white font-bold text-lg mb-4">{p.title}</h4>
                <p className="text-[#9fa4b8] text-sm mb-6 max-w-xs">{p.desc}</p>
                <Link href="/inscription" className="inline-flex items-center gap-2 text-sm font-bold text-[#3b82f6]">
                  Commencer
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </Link>
              </div>
              {p.featured && (
                <div className="project-accent-pill absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-3 rounded-2xl bg-[#212432]/90 backdrop-blur-md border border-white/20">
                  <div>
                    <small className="text-[#9fa4b8] block">Multi-Réseaux</small>
                    <strong className="text-white font-semibold">{p.title}</strong>
                  </div>
                  <span className="pill-arrow text-[#3b82f6] font-bold">→</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
