"use client";

import Link from "next/link";

const projects = [
  { category: "instagram", title: "+320K Abonnés en 60 Jours", img: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=600&q=80", span: "row-2", featured: false },
  { category: "linkedin", title: "Stratégie Personal Branding CEO", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80", span: "", featured: false },
  { category: "tiktok", title: "4.8M Vues Organiques", img: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=600&q=80", span: "", featured: false },
  { category: "instagram", title: "Lancement Agence Pulse", img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80", span: "", featured: true },
  { category: "youtube", title: "Taux de Rétention 78%", img: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80", span: "", featured: false },
  { category: "tiktok", title: "Programme Ambassadeurs 2026", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80", span: "", featured: false },
  { category: "youtube", title: "Gestion de 120 Comptes Internationaux", img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80", span: "col-2", featured: false },
];

export function ProjectsSection() {
  return (
    <section className="projects-section py-24 px-6" id="projects">
      <div className="container max-w-[1140px] mx-auto">
        <div className="projects-top-bar flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
          <div>
            <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">ÉTUDES DE CAS</span>
            <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white">Campagnes Propulsées par Vayonis</h2>
          </div>
          <div className="project-filters flex flex-wrap gap-2">
            {["Tous", "Instagram", "TikTok", "LinkedIn", "YouTube"].map((f) => (
              <button key={f} className="filter-btn px-4 py-2 rounded-lg border border-white/10 text-xs font-medium uppercase tracking-wider text-[#9fa4b8] hover:text-[#3b82f6] hover:border-[#3b82f6]/50 transition-colors">
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-mosaic-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div key={i} className={`project-item relative rounded-2xl overflow-hidden border border-white/10 group ${p.span === "row-2" ? "lg:row-span-2" : ""} ${p.span === "col-2" ? "lg:col-span-2" : ""} ${p.featured ? "featured-project" : ""}`}>
              <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
              <div className="project-hover-card absolute inset-0 bg-black/60 flex flex-col items-end justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-bold uppercase tracking-wider text-[#3b82f6] mb-2">{p.category}</span>
                <h4 className="text-white font-bold text-lg">{p.title}</h4>
              </div>
              {p.featured && (
                <div className="project-accent-pill absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-3 rounded-xl bg-[#212432]/90 backdrop-blur-md border border-white/20">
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
      </div>
    </section>
  );
}
