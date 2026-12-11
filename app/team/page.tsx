"use client";

import Link from "next/link";

const team = [
  { name: "Lucas Moreau", role: "Lead AI Architect", desc: "Architecte des moteurs de recommandation et d'analyse prédictive.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80", active: false },
  { name: "Inès Laurent", role: "Head of Growth", desc: "Stratégie de croissance et acquisition d'utilisateurs à l'international.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80", active: true },
  { name: "David Mensah", role: "VP Engineering", desc: "Responsable de l'infrastructure technique et de la scalabilité.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80", active: false },
  { name: "Maya Lin", role: "Creator Success Lead", desc: "Accompagnement des créateurs et optimisation de leur contenu.", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80", active: false },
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
            Les Esprits Derrière<br />
            Vayonis
          </h1>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Des experts en social media, IA et produit qui construisent la plateforme de demain.
          </p>
        </div>

        <div className="team-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((t) => (
            <div key={t.name} className={`team-card relative rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 backdrop-blur-sm ${t.active ? "active-white border-[#3b82f6]/30 shadow-[0_0_40px_rgba(59,130,246,0.15)]" : ""}`}>
              <div className="team-avatar-wrap h-64 overflow-hidden relative">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {t.active && (
                  <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-[#3b82f6] flex items-center justify-center text-[10px] font-bold text-white shadow-lg">
                    ★
                  </div>
                )}
              </div>
              <div className="team-trapezoid p-6">
                <h4 className="text-white font-bold text-lg mb-2">{t.name}</h4>
                <span className={`text-[#3b82f6] font-medium text-sm block mb-4 ${t.active ? "text-[#3b82f6]" : "text-[#9fa4b8]"}`}>{t.role}</span>
                <p className="text-[#9fa4b8] text-sm leading-relaxed mb-6">{t.desc}</p>
                <div className="team-socials flex gap-3">
                  {["X", "in", "ig", "yt"].map((s) => (
                    <a key={s} href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-xs font-bold text-[#9fa4b8] hover:text-[#3b82f6] hover:border-[#3b82f6]/50 transition-colors">
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
