"use client";

import Link from "next/link";

const posts = [
  { date: "14 Nov 2026", author: "Équipe Vayonis", title: "Algorithme Instagram 2026 : Comment Maximiser la Portée des Carrousels", desc: "Analyse de 500 000 publications : les formats hybrides audio + carrousel génèrent +64% d'enregistrements.", tag: "Instagram", img: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=600&q=80", order: "text-first" },
  { date: "09 Nov 2026", author: "Inès Laurent", title: "Les 7 KPIs Indispensables Pour Prouver le ROI de Vos Campagnes Clients", desc: "Dépassez les likes : mesurez le taux de conversion assistée, la vélocité de partage et le coût par engagement.", tag: "Analytics", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80", order: "image-first" },
  { date: "02 Nov 2026", author: "Lucas Moreau", title: "Automatiser Sans Déshumaniser : Le Guide IA du Community Manager", desc: "Comment combiner planification intelligente et interactions authentiques en temps réel avec votre communauté.", tag: "IA & Workflow", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80", order: "text-first" },
];

export function BlogSection() {
  return (
    <section className="blog-section py-24 px-6" id="blog">
      <div className="container max-w-[1140px] mx-auto">
        <div className="section-header-center text-center mb-12">
          <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">BLOG & RESSOURCES</span>
          <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">Dernières Tendances Social Media</h2>
        </div>

        <div className="blog-grid-3 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.date} className="blog-col-card rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 backdrop-blur-sm flex flex-col">
              {post.order === "image-first" ? (
                <>
                  <div className="blog-img-box h-48 overflow-hidden">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="blog-text-box p-6 flex flex-col">
                    <div className="blog-meta flex gap-2 text-xs text-[#9fa4b8] mb-3">
                      <span>{post.author}</span><span>•</span><span>{post.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{post.title}</h3>
                    <p className="text-[#c7ccd8] text-sm mb-4 leading-relaxed">{post.desc}</p>
                    <div className="blog-card-bottom flex items-center justify-between mt-auto">
                      <span className="blog-tag inline-block px-2 py-1 rounded text-xs font-bold text-[#3b82f6] border border-[#3b82f6]/20">{post.tag}</span>
                      <Link href="#" className="blog-read-btn text-xs font-bold text-[#3b82f6] underline-offset-2 hover:underline">Lire l'article →</Link>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="blog-text-box p-6 flex flex-col">
                    <div className="blog-meta flex gap-2 text-xs text-[#9fa4b8] mb-3">
                      <span>{post.author}</span><span>•</span><span>{post.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{post.title}</h3>
                    <p className="text-[#c7ccd8] text-sm mb-4 leading-relaxed">{post.desc}</p>
                    <div className="blog-card-bottom flex items-center justify-between mt-auto">
                      <span className="blog-tag inline-block px-2 py-1 rounded text-xs font-bold text-[#3b82f6] border border-[#3b82f6]/20">{post.tag}</span>
                      <Link href="#" className="blog-read-btn text-xs font-bold text-[#3b82f6] underline-offset-2 hover:underline">Lire l'article →</Link>
                    </div>
                  </div>
                  <div className="blog-img-box h-48 overflow-hidden">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
                  </div>
                </>
              )}
            </article>
          ))}
        </div>

        <div className="section-cta-center mt-12">
          <Link href="#blog" className="btn-pill btn-accent inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold">
            <span>Tous Nos Articles</span>
            <span className="btn-circle-icon w-5 h-5 text-[10px]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
