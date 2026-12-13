"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, BarChart3, Star, Layout, Bot, MessageCircle, ArrowRight } from "lucide-react";

const ICONS: Record<string, React.ReactNode> = {
  "01": <Calendar size={20} strokeWidth={2} />,
  "02": <BarChart3 size={20} strokeWidth={2} />,
  "03": <Star size={20} strokeWidth={2} fill="currentColor" />,
  "04": <Layout size={20} strokeWidth={2} />,
  "05": <Bot size={20} strokeWidth={2} />,
  "06": <MessageCircle size={20} strokeWidth={2} />,
};

const services = [
  {
    num: "01",
    title: "Calendrier Éditorial",
    desc: "Programmez Reels, Shorts, Carrousels et Threads sur une grille visuelle glisser-déposer.",
    items: ["Aperçu natif avant publication", "Recyclage automatique des top posts", "Validation client en un lien"],
    color: "#3b82f6",
    image: "/images/calendrier.webp",
    alt: "Calendrier éditorial affiché sur un écran d'ordinateur",
  },
  {
    num: "02",
    title: "Analytics & KPIs IA",
    desc: "Suivez l'évolution de vos abonnés, le taux d'engagement réel et le ROI de chaque campagne.",
    items: ["Tableaux de bord multi-comptes", "Benchmark concurrentiel en direct", "Rapports marque blanche automatisés"],
    color: "#00bfc5",
    image: "/images/analytics.webp",
    alt: "Tableaux de bord et graphiques d'analyse sur un écran",
  },
  {
    num: "03",
    title: "Studio Copywriting IA",
    desc: "Générez des hooks viraux, hashtags ciblés et scripts vidéo adaptés à votre ton de marque.",
    items: ["Générateur de hooks TikTok & Reels", "Boîte de réception sociale unifiée", "Bibliothèque média cloud partagée"],
    color: "#ff7469",
    image: "/images/copywriting.webp",
    alt: "Personne rédigeant un contenu sur un ordinateur portable",
  },
  {
    num: "04",
    title: "Planification Multi-Réseaux",
    desc: "Connectez tous vos comptes sociaux et publiez en une fois depuis un seul calendrier.",
    items: ["Calendrier unifié", "Drag & drop intuitif", "Publication différée intelligente"],
    color: "#a58bea",
    image: "/images/hero.webp",
    alt: "Publications préparées sur plusieurs réseaux depuis un ordinateur",
  },
  {
    num: "05",
    title: "IA & Workflow",
    desc: "Automatisez vos tâches répétitives et collaborez avec votre équipe en temps réel.",
    items: ["Génération de contenu IA", "Workflow d'approbation client", "Rôles et permissions granulaires"],
    color: "#7fd9dc",
    image: "/images/pourquoi.webp",
    alt: "Équipe collaborant sur un flux de travail autour d'un écran",
  },
  {
    num: "06",
    title: "Gestion de Communauté",
    desc: "Répondez aux commentaires et messages privés depuis une boîte de réception unifiée.",
    items: ["Boîte de réception sociale", "Modération des commentaires", "Historique des conversations"],
    color: "#6c45d9",
    image: "/images/copywriting.webp",
    alt: "Gestion des messages et commentaires depuis un ordinateur portable",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[1140px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Fonctionnalités</span>
        </nav>

        <div className="text-center mb-16">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">NOS FONCTIONNALITÉS</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Des Outils Puissants<br />
            Pour Votre Croissance
          </h1>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Tout ce dont vous avez besoin pour planifier, publier et analyser vos réseaux sociaux depuis une seule plateforme.
          </p>
        </div>

        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <article key={s.num} className="service-card rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 backdrop-blur-sm hover:border-[#3b82f6]/50 transition-all duration-300 group">
              <div className="service-img-wrap h-64 overflow-hidden relative">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="object-cover"
                />
                <span className="absolute top-6 right-6 z-10 w-10 h-10 rounded-xl flex items-center justify-center bg-[#3b82f6]/20 text-[#3b82f6] border border-[#3b82f6]/30 backdrop-blur-sm">
                  {ICONS[s.num]}
                </span>
              </div>
              <div className="service-body p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white border border-${s.color === "#3b82f6" ? "blue-500/20" : "white/10"} ${s.color === "#3b82f6" ? "bg-blue-500/20" : ""}`}>
                    {s.num}
                  </span>
                  <h3 className="text-xl font-bold text-white">{s.title}</h3>
                </div>
                <p className="text-[#9fa4b8] text-sm mb-6 leading-relaxed">{s.desc}</p>
                <ul className="service-list space-y-3 mb-8">
                  {s.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#c7ccd8] leading-relaxed">
                      <div className="w-2 h-2 rounded-full bg-[#3b82f6] mt-2 flex-shrink-0" />
                    {item}
                  </li>
                  ))}
                </ul>
                <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-[#3b82f6] hover:text-[#3b82f6]/80 transition-colors">
                  En savoir plus
                  <ArrowRight size={14} strokeWidth={2.5} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
