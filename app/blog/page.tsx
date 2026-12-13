"use client";

import Link from "next/link";
import Image from "next/image";

const posts = [
  { date: "14 Nov 2026", author: "Équipe Vayonis", title: "Algorithme Instagram : Comment Maximiser la Portée des Carrousels", desc: "Formats hybrides, rythme de publication et signaux d'engagement : les leviers à suivre pour vos carrousels.", tag: "Instagram" },
  { date: "09 Nov 2026", author: "Équipe Vayonis", title: "Mesurer l'Impact de Vos Campagnes Clients", desc: "Dépassez les likes : mesurez le taux de conversion assistée, la vélocité de partage et le coût par engagement.", tag: "Analytics" },
  { date: "02 Nov 2026", author: "Équipe Vayonis", title: "Automatiser Sans Déshumaniser : Le Guide IA du Community Manager", desc: "Comment combiner planification intelligente et interactions authentiques en temps réel avec votre communauté.", tag: "IA & Workflow" },
  { date: "19 Oct 2026", author: "Équipe Vayonis", title: "LinkedIn : Les Nouveaux Formats Qui Convertissent", desc: "Le guide complet des newsletters LinkedIn et des vidéos natives pour le B2B.", tag: "LinkedIn" },
  { date: "05 Oct 2026", author: "Équipe Vayonis", title: "TikTok Shop : Intégrer le Commerce à Votre Stratégie Social", desc: "Comment utiliser TikTok Shop pour vendre directement depuis vos vidéos.", tag: "TikTok" },
  { date: "22 Sep 2026", author: "Équipe Vayonis", title: "Calendrier Éditorial : Organiser Votre Mois de Contenu", desc: "La méthode Vayonis pour planifier efficacement sans s'épuiser.", tag: "Workflow" },
];

const blogImages = [
  { src: "/images/calendrier.webp", alt: "Planification de publications Instagram sur un calendrier éditorial" },
  { src: "/images/analytics.webp", alt: "Graphiques de mesure de performance sur un écran" },
  { src: "/images/copywriting.webp", alt: "Rédaction de contenu assistée par ordinateur" },
  { src: "/images/hero.webp", alt: "Créateurs préparant des publications professionnelles" },
  { src: "/images/pourquoi.webp", alt: "Équipe travaillant sur une stratégie de contenus vidéo" },
  { src: "/images/calendrier.webp", alt: "Organisation d'un mois de contenu sur un calendrier éditorial" },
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
          {posts.map((post, i) => (
            <article key={post.date} className="blog-card rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 backdrop-blur-sm flex flex-col hover:border-[#3b82f6]/50 transition-colors duration-300">
              <div className="blog-img-box h-56 overflow-hidden relative">
                <Image
                  src={blogImages[i].src}
                  alt={blogImages[i].alt}
                  fill
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="object-cover"
                />
                <span className="blog-tag absolute top-4 left-4 z-10 inline-block px-3 py-1 rounded text-xs font-bold text-[#3b82f6] border border-[#3b82f6]/20 bg-[#181a24]/80 backdrop-blur-sm">{post.tag}</span>
              </div>
              <div className="blog-text-box p-6 flex flex-col">
                <div className="blog-meta flex gap-2 text-xs text-[#9fa4b8] mb-3">
                  <span>{post.author}</span><span>•</span><span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-tight">{post.title}</h3>
                <p className="text-[#c7ccd8] text-sm mb-6 leading-relaxed">{post.desc}</p>
                <Link href="/blog" className="blog-read-btn inline-flex items-center gap-2 text-sm font-bold text-[#3b82f6] underline-offset-2 hover:underline transition-colors">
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
