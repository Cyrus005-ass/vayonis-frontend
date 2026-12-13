"use client";

import Link from "next/link";
import Image from "next/image";

const benefits = [
  { title: "Planification centralisée", desc: "Organisez vos publications multi-réseaux depuis un calendrier unique." },
  { title: "Meilleurs horaires suggérés", desc: "Préparez vos contenus aux heures où votre audience est la plus active." },
  { title: "Rapports partageables", desc: "Exportez des synthèses claires de vos performances pour vos clients ou votre équipe." },
  { title: "Suivi multi-comptes", desc: "Gardez une vue d'ensemble sur l'ensemble de vos comptes connectés." },
];

export function MetricsSection() {
  return (
    <section className="video-metrics-section py-24 px-6">
      <div className="video-banner-area relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#2a2356] via-[#151826] to-[#0b3b42]">
        <Image
          src="/images/analytics.webp"
          alt="Tableau de bord analytique affichant des graphiques de performance"
          fill
          sizes="(min-width: 768px) 1140px, 100vw"
          className="object-cover"
        />
        <div className="video-dark-overlay absolute inset-0" style={{
          background: "linear-gradient(180deg, rgba(17, 19, 27, 0.80) 0%, rgba(24, 26, 36, 0.95) 100%)",
        }} />
        <div className="video-top-ribbon absolute top-6 right-6 z-10">
          <button className="video-play-btn w-10 h-10 rounded-full bg-[#3b82f6] flex items-center justify-center" aria-label="Lancer la vidéo">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="8 5 19 12 8 19 8 5" />
            </svg>
          </button>
        </div>
        <div className="container video-center-content relative z-10 flex flex-col items-center justify-center text-center px-6 py-24">
          <div className="video-outlined-word text-[#3b82f6] text-xs font-bold uppercase tracking-widest mb-4">WATCH&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;DEMO</div>
          <div className="video-bracket-frame mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">Découvrez Vayonis en Action</h2>
            <p className="text-[#9fa4b8] text-lg max-w-lg mx-auto">Visualisez comment planifier un mois complet de contenu multi-réseaux depuis un seul espace.</p>
          </div>
          <Link href="/inscription" className="btn-pill btn-accent inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold">
            <span>Créer un compte</span>
            <span className="btn-circle-icon w-5 h-5 text-[10px]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      <div className="container mt-16">
        <div className="metrics-white-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div key={i} className="gauge-item text-center rounded-3xl border border-white/10 bg-[#212432]/30 p-6">
              <h4 className="text-white font-semibold mb-2">{b.title}</h4>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
