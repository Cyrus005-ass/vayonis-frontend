"use client";

const projects = [
  { category: "instagram", title: "Carrousels & Reels planifiés", desc: "Préparez vos posts et reels Instagram depuis votre calendrier éditorial.", span: "row-2", featured: false },
  { category: "linkedin", title: "Publications professionnelles", desc: "Soignez votre présence LinkedIn avec des contenus programmés à l'avance.", span: "", featured: false },
  { category: "tiktok", title: "Vidéos courtes programmées", desc: "Planifiez vos vidéos TikTok et gardez le rythme de publication." , span: "", featured: false },
  { category: "instagram", title: "Un calendrier pour tous vos comptes", desc: "Centralisez vos publications multi-réseaux dans un seul espace.", span: "", featured: true },
  { category: "youtube", title: "Shorts & vidéos longues", desc: "Préparez vos Shorts et vos vidéos YouTube depuis le même outil.", span: "", featured: false },
  { category: "tiktok", title: "Séries de contenus courts", desc: "Organisez vos séries TikTok et leurs déclinaisons par réseau.", span: "", featured: false },
  { category: "youtube", title: "Suivi de comptes multiples", desc: "Gardez une vue d'ensemble sur vos comptes et leurs performances.", span: "col-2", featured: false },
];

export function ProjectsSection() {
  return (
    <section className="projects-section py-24 px-6" id="projects">
      <div className="container max-w-[1140px] mx-auto">
        <div className="projects-top-bar flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
          <div>
            <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">CAS D'USAGE</span>
            <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white">Ce que vous pouvez publier avec Vayonis</h2>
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
            <div key={i} className={`project-item flex flex-col rounded-2xl border border-white/10 bg-[#212432]/30 p-6 ${p.span === "row-2" ? "lg:row-span-2" : ""} ${p.span === "col-2" ? "lg:col-span-2" : ""} ${p.featured ? "border-[#3b82f6]/30" : ""}`}>
              <span className="text-xs font-bold uppercase tracking-wider text-[#3b82f6] mb-2">{p.category}</span>
              <h4 className="text-white font-bold text-lg">{p.title}</h4>
              <p className="text-[#9fa4b8] text-sm mt-2 leading-relaxed">{p.desc}</p>
              {p.featured && (
                <span className="mt-auto inline-flex w-fit items-center rounded-lg border border-white/20 bg-[#212432]/90 px-3 py-1.5 text-xs font-semibold text-white">
                  Multi-Réseaux
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
