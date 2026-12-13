"use client";

import Link from "next/link";
import Image from "next/image";

const services = [
  {
    num: "01",
    title: "Calendrier Éditorial",
    desc: "Programmez Reels, Shorts, Carrousels et Threads sur une grille visuelle glisser-déposer.",
    items: ["Aperçu natif avant publication", "Recyclage automatique des top posts", "Validation client en un lien"],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    featured: false,
    image: "/images/calendrier.webp",
    alt: "Calendrier éditorial affiché sur un écran d'ordinateur",
  },
  {
    num: "02",
    title: "Analytics & KPIs IA",
    desc: "Suivez l'évolution de vos abonnés, le taux d'engagement réel et le ROI de chaque campagne.",
    items: ["Tableaux de bord multi-comptes", "Benchmark concurrentiel en direct", "Rapports marque blanche automatisés"],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    featured: true,
    image: "/images/analytics.webp",
    alt: "Tableaux de bord et graphiques d'analyse sur un écran",
  },
  {
    num: "03",
    title: "Studio Copywriting IA",
    desc: "Générez des hooks viraux, hashtags ciblés et scripts vidéo adaptés à votre ton de marque.",
    items: ["Générateur de hooks TikTok & Reels", "Boîte de réception sociale unifiée", "Bibliothèque média cloud partagée"],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    featured: false,
    image: "/images/copywriting.webp",
    alt: "Personne rédigeant un contenu sur un ordinateur portable",
  },
];

export function ServicesSection() {
  return (
    <section className="services-section py-24 px-6" id="services">
      <div className="container max-w-[1140px] mx-auto">
        <div className="section-header-center text-center mb-16">
          <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">NOS FONCTIONNALITÉS</span>
          <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">Des Outils Puissants Pour Votre Croissance</h2>
        </div>

        <div className="services-grid-3 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <article key={s.num} className={`service-card group relative rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 backdrop-blur-sm ${s.featured ? "featured-accent border-[#3b82f6]/30 shadow-[0_0_40px_rgba(59,130,246,0.2)]" : ""}`}>
              <div className="service-img-wrap relative h-48 overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="object-cover"
                />
                <span className={`service-corner-icon absolute top-4 right-4 z-10 w-8 h-8 rounded-lg flex items-center justify-center bg-white/10 text-white ${s.featured ? "dark bg-[#3b82f6]" : ""}`}>
                  {s.icon}
                </span>
              </div>
              <div className="service-body p-6">
                <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-[#9fa4b8] text-sm mb-4 leading-relaxed">{s.desc}</p>
                <ul className="service-list space-y-2 mb-6">
                  {s.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#c7ccd8]">
                      <span className="w-1 h-1 rounded-full bg-[#3b82f6] mt-2.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="service-card-footer flex items-center justify-between">
                  <span className="service-num text-xs font-bold text-[#3b82f6]">{s.num}</span>
                  <Link href="/services" className="service-arrow-link text-[#3b82f6] font-bold text-xs">→</Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="section-cta-center mt-12">
          <Link href="/services" className="btn-pill btn-accent inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold">
            <span>Voir Toutes les Fonctionnalités</span>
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
