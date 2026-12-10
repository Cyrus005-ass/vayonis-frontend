"use client";

import Link from "next/link";

const testimonials = [
  { name: "Léa Bernard", role: "Fondatrice, Studio Kroma", quote: "Vayonis a complètement transformé notre agence. Nous gérons 35 comptes Instagram et TikTok avec deux fois moins d'allers-retours clients grâce aux liens de validation.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80", rating: 5, featured: false },
  { name: "Thomas K.", role: "Créateur Tech & IA (210K)", quote: "L'analyse prédictive des créneaux horaires m'a fait passer de 45K à 190K abonnés sur TikTok en quatre mois. L'interface sombre est ultra rapide et intuitive.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80", rating: 5, featured: true },
  { name: "Sofia Diallo", role: "Social Media Lead, NexaBrand", quote: "Les rapports analytics automatisés en marque blanche impressionnent nos clients chaque lundi matin. Le meilleur investissement SaaS de notre pôle digital.", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80", rating: 5, featured: false },
  { name: "Julien Petit", role: "Community Manager Freelance", quote: "Gain de temps énorme sur la planification hebdomadaire. Je passe maintenant 2h au lieu de 8h sur mes calendriers.", img: "https://images.unsplash.com/photo-1535706937624-77a77252c310?auto=format&fit=crop&w=400&q=80", rating: 5, featured: false },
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
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">AVIS CLIENTS</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ce Que Disent Nos<br />
            Créateurs & Agences
          </h1>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Rejoignez les milliers de créateurs et agences qui font confiance à Vayonis pour gérer leurs réseaux sociaux.
          </p>
        </div>

        <div className="testimonials-grid grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <article key={t.name} className={`testimonial-card rounded-3xl p-8 border border-white/10 bg-[#212432]/30 backdrop-blur-sm ${t.featured ? "featured-card border-[#3b82f6]/30 shadow-[0_0_40px_rgba(59,130,246,0.2)]" : ""}`}>
              <div className="stars-row text-[#ffd400] text-xl font-bold mb-6">{Array.from({ length: t.rating }).map(() => "★").join("")}</div>
              <p className="testimonial-quote text-[#9fa4b8] text-lg mb-8 leading-relaxed italic">{t.quote}</p>
              <div className="testimonial-author flex items-center gap-4">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover shadow-lg" />
                <div>
                  <strong className="text-white text-lg">{t.name}</strong>
                  <span className="text-xs text-[#9fa4b8] block">{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
