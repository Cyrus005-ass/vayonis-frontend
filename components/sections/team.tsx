"use client";

const expertise = [
  { title: "Produit", desc: "Une expérience simple, pensée pour le travail quotidien des créateurs et des équipes social media." },
  { title: "Ingénierie", desc: "Des connexions aux plateformes et une publication fiable, au service de votre calendrier éditorial." },
  { title: "Design", desc: "Une interface claire pour préparer, valider et suivre vos contenus sans friction." },
  { title: "Accompagnement", desc: "Un support à l'écoute pour vous aider à tirer le meilleur de la plateforme." },
];

export function TeamSection() {
  return (
    <section className="team-section py-24 px-6" id="team">
      <div className="container max-w-[1140px] mx-auto">
        <div className="section-header-center text-center mb-12">
          <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">NOTRE ÉQUIPE</span>
          <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">Des expertises dédiées à votre présence sociale</h2>
          <p className="text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Produit, ingénierie, design et accompagnement : une équipe qui construit la plateforme au quotidien.
          </p>
        </div>

        <div className="team-grid-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((t, i) => (
            <div key={i} className="team-card relative rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30">
              <div aria-hidden className="h-32 bg-gradient-to-br from-[#3b82f6]/50 via-[#212432] to-[#11131b]" />
              <div className="team-trapezoid p-5">
                <h4 className="text-white font-bold mb-2">{t.title}</h4>
                <p className="text-[#9fa4b8] text-sm leading-relaxed">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
