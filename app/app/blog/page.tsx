"use client";

import Link from "next/link";

const posts = [
  { date: "14 Nov 2026", author: "Équipe Vayonis", title: "Algorithme Instagram 2026 : Comment Maximiser la Portée des Carrousels", desc: "Analyse de 500 000 publications : les formats hybrides audio + carrousel génèrent +64% d'enregistrements.", tag: "Instagram", img: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=800&q=80" },
  { date: "09 Nov 2026", author: "Inès Laurent", title: "Les 7 KPIs Indispensables Pour Prouver le ROI de Vos Campagnes Clients", desc: "Dépassez les likes : mesurez le taux de conversion assistée, la vélocité de partage et le coût par engagement.", tag: "Analytics", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" },
  { date: "02 Nov 2026", author: "Lucas Moreau", title: "Automatiser Sans Déshumaniser : Le Guide IA du Community Manager", desc: "Comment combiner planification intelligente et interactions authentiques en temps réel avec votre communauté.", tag: "IA & Workflow", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" },
  { date: "19 Oct 2026", author: "David Mensah", title: "LinkedIn 2026 : Les Nouveaux Formats Qui Convertissent", desc: "Le guide complet des newsletters LinkedIn et des vidéos natives pour le B2B.", tag: "LinkedIn", img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80" },
  { date: "05 Oct 2026", author: "Maya Lin", title: "TikTok Shop : Intégrer le Commerce à Votre Stratégie Social", desc: "Comment utiliser TikTok Shop pour vendre directement depuis vos vidéos.", tag: "TikTok", img: "https://images.unsplash.com/photo-1604036741387-839957a29a9b?auto=format&fit=crop&w=800&q=80" },
  { date: "22 Sep 2026", author: "Équipe Vayonis", title: "Calendrier Éditorial : Comment Organiser un Mois de Contenu en 1 Heure", desc: "La méthode Vayonis pour planifier efficacement sans s'épuiser.", tag: "Workflow", img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80" },
];

export default function BlogPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[1140px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Blog</span>
        </nav>

        <div className="text-center mb-16">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">BLOG & RESSOURCES</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Dernières Tendances<br />
            Social Media
          </h1>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Conseils, analyses et guides pour booster votre stratégie social media en 2026.
          </p>
        </div>

        <div className="blog-grid grid grid-cols-1 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.date} className="blog-card rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 backdrop-blur-sm flex flex-col hover:border-[#3b82f6]/50 transition-colors duration-300">
              <div className="blog-img-box h-56 overflow-hidden relative">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="blog-tag absolute top-4 left-4 inline-block px-3 py-1 rounded text-xs font-bold text-[#3b82f6] border border-[#3b82f6]/20">{post.tag}</span>
              </div>
              <div className="blog-text-box p-6 flex flex-col">
                <div className="blog-meta flex gap-2 text-xs text-[#9fa4b8] mb-3">
                  <span>{post.author}</span><span>•</span><span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-tight">{post.title}</h3>
                <p className="text-[#c7ccd8] text-sm mb-6 leading-relaxed">{post.desc}</p>
                <Link href="#" className="blog-read-btn inline-flex items-center gap-2 text-sm font-bold text-[#3b82f6] underline-offset-2 hover:underline transition-colors">
                  Lire l'article
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
