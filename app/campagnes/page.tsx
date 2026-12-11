"use client";

import Link from "next/link";

const projects = [
  { category: "Instagram", title: "+320K Abonnés en 60 Jours", desc: "Campagne Reels Mode pour une marque de prêt-à-porter.", img: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=800&q=80", featured: false },
  { category: "LinkedIn", title: "Stratégie Personal Branding CEO", desc: "Positionnement et croissance d'un dirigeant sur LinkedIn.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80", featured: false },
  { category: "TikTok", title: "4.8M Vues Organiques", desc: "Stratégie de contenu viral pour un créateur tech.", img: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80", featured: false },
  { category: "Instagram", title: "Lancement Agence Pulse", desc: "Lancement multi-réseaux d'une nouvelle agence digitale.", img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80", featured: true },
  { category: "YouTube", title: "Taux de Rétention 78%", desc: "Optimisation de la rétention sur YouTube Shorts.", img: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80", featured: false },
  { category: "TikTok", title: "Programme Ambassadeurs 2026", desc: "Déploiement d'un programme d'ambassadeurs à grande échelle.", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80", featured: false },
  { category: "YouTube", title: "Gestion de 120 Comptes Internationaux", desc: "Suivi et publication pour une entreprise mondiale.", img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80", featured: false },
];

export default function CampagnesPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[1140px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Études de cas</span>
        </nav>

        <div className="text-center mb-16">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">ÉTUDES DE CAS</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Campagnes Propulsées<br />
            par Vayonis
          </h1>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Découvrez comment nos clients utilisent Vayonis pour développer leur audience et automatiser leur présence sociale.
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
              <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/60 flex flex-col items-end justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-bold uppercase tracking-wider text-[#3b82f6] mb-2">{p.category}</span>
                <h4 className="text-white font-bold text-lg mb-4">{p.title}</h4>
                <p className="text-[#9fa4b8] text-sm mb-6 max-w-xs">{p.desc}</p>
                <Link href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-[#3b82f6]">
                  Voir le cas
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
