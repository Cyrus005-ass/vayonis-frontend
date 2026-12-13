"use client";

import Link from "next/link";
import Image from "next/image";

const posts = [
  { date: "14 Nov 2026", author: "Équipe Vayonis", title: "Algorithme Instagram : Comment Maximiser la Portée des Carrousels", desc: "Formats hybrides, rythme de publication et signaux d'engagement : les leviers à suivre pour vos carrousels.", tag: "Instagram", order: "text-first" },
  { date: "09 Nov 2026", author: "Équipe Vayonis", title: "Mesurer l'Impact de Vos Campagnes Clients", desc: "Dépassez les likes : mesurez le taux de conversion assistée, la vélocité de partage et le coût par engagement.", tag: "Analytics", order: "image-first" },
  { date: "02 Nov 2026", author: "Équipe Vayonis", title: "Automatiser Sans Déshumaniser : Le Guide IA du Community Manager", desc: "Comment combiner planification intelligente et interactions authentiques en temps réel avec votre communauté.", tag: "IA & Workflow", order: "text-first" },
];

const blogImages = [
  { src: "/images/calendrier.webp", alt: "Planification de publications sur un calendrier éditorial" },
  { src: "/images/analytics.webp", alt: "Graphiques de mesure de performance sur un écran" },
  { src: "/images/copywriting.webp", alt: "Rédaction de contenu sur un ordinateur portable" },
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
          {posts.map((post, i) => (
            <article key={post.date} className="blog-col-card rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 backdrop-blur-sm flex flex-col">
              {post.order === "image-first" ? (
                <>
                  <div className="blog-img-box relative h-48 overflow-hidden">
                  <Image
                    src={blogImages[i].src}
                    alt={blogImages[i].alt}
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="object-cover"
                  />
                  </div>
                  <div className="blog-text-box p-6 flex flex-col">
                    <div className="blog-meta flex gap-2 text-xs text-[#9fa4b8] mb-3">
                      <span>{post.author}</span><span>•</span><span>{post.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{post.title}</h3>
                    <p className="text-[#c7ccd8] text-sm mb-4 leading-relaxed">{post.desc}</p>
                    <div className="blog-card-bottom flex items-center justify-between mt-auto">
                      <span className="blog-tag inline-block px-2 py-1 rounded text-xs font-bold text-[#3b82f6] border border-[#3b82f6]/20">{post.tag}</span>
                      <Link href="/blog" className="blog-read-btn text-xs font-bold text-[#3b82f6] underline-offset-2 hover:underline">Lire l'article →</Link>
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
                      <Link href="/blog" className="blog-read-btn text-xs font-bold text-[#3b82f6] underline-offset-2 hover:underline">Lire l'article →</Link>
                    </div>
                  </div>
                  <div className="blog-img-box relative h-48 overflow-hidden">
                  <Image
                    src={blogImages[i].src}
                    alt={blogImages[i].alt}
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="object-cover"
                  />
                  </div>
                </>
              )}
            </article>
          ))}
        </div>

        <div className="section-cta-center mt-12">
          <Link href="/blog" className="btn-pill btn-accent inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold">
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
