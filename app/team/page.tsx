"use client";

import Link from "next/link";

const expertise = [
  { title: "Produit", desc: "Une expérience simple, pensée pour le travail quotidien des créateurs et des équipes social media." },
  { title: "Ingénierie", desc: "Des connexions aux plateformes et une publication fiable, au service de votre calendrier éditorial." },
  { title: "Design", desc: "Une interface claire pour préparer, valider et suivre vos contenus sans friction." },
  { title: "Accompagnement", desc: "Un support à l'écoute pour vous aider à tirer le meilleur de la plateforme." },
];

export default function TeamPage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[1140px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Notre équipe</span>
        </nav>

        <div className="text-center mb-16">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">NOTRE ÉQUIPE</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Des expertises dédiées<br />
            à votre présence sociale
          </h1>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Produit, ingénierie, design et accompagnement : une équipe qui construit la plateforme au quotidien.
          </p>
        </div>

        <div className="team-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {expertise.map((t) => (
            <div key={t.title} className="team-card relative rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 backdrop-blur-sm">
              <div aria-hidden className="h-40 bg-gradient-to-br from-[#3b82f6]/50 via-[#212432] to-[#11131b]" />
              <div className="team-trapezoid p-6">
                <h4 className="text-white font-bold text-lg mb-2">{t.title}</h4>
                <p className="text-[#9fa4b8] text-sm leading-relaxed">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
