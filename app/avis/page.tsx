"use client";

import Link from "next/link";

const benefits = [
  { title: "Validez avant de publier", desc: "Partagez un aperçu de vos publications et recueillez les validations de vos clients ou de votre équipe, sans allers-retours dispersés." },
  { title: "Programmez aux bons moments", desc: "Préparez vos contenus à l'avance et appuyez-vous sur les suggestions de créneaux pour toucher votre audience." },
  { title: "Partagez des rapports clairs", desc: "Exportez des synthèses de performance présentables à vos clients et à votre direction." },
  { title: "Centralisez vos comptes", desc: "Pilotez vos publications multi-réseaux depuis un calendrier unique, sans jongler entre les applications." },
];

export default function AvisPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[1140px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Avis clients</span>
        </nav>

        <div className="text-center mb-16">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">POURQUOI VAYONIS</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ce que Vayonis vous<br />
            permet de faire
          </h1>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Publication, validation et rapports : les usages concrets de la plateforme pour les créateurs et les agences.
          </p>
        </div>

        <div className="testimonials-grid grid grid-cols-1 lg:grid-cols-2 gap-8">
          {benefits.map((b) => (
            <article key={b.title} className="testimonial-card rounded-3xl p-8 border border-white/10 bg-[#212432]/30 backdrop-blur-sm">
              <h2 className="text-white font-bold text-xl mb-3">{b.title}</h2>
              <p className="text-[#9fa4b8] leading-relaxed">{b.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
