"use client";

const benefits = [
  { title: "Validez avant de publier", desc: "Partagez un aperçu de vos publications et recueillez les validations de vos clients ou de votre équipe, sans allers-retours dispersés." },
  { title: "Programmez aux bons moments", desc: "Préparez vos contenus à l'avance et appuyez-vous sur les suggestions de créneaux pour toucher votre audience." },
  { title: "Partagez des rapports clairs", desc: "Exportez des synthèses de performance présentables à vos clients et à votre direction." },
];

export function TestimonialsSection() {
  return (
    <section className="testimonials-section py-24 px-6" id="testimonials">
      <div className="container max-w-[1140px] mx-auto">
        <div className="section-header-center text-center mb-12">
          <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">POURQUOI VAYONIS</span>
          <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">Pensé pour les créateurs &amp; les agences</h2>
        </div>

        <div className="testimonials-grid-3 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <article key={b.title} className="testimonial-card rounded-3xl p-6 border border-white/10 bg-[#212432]/30 backdrop-blur-sm">
              <h3 className="text-white font-bold text-lg mb-3">{b.title}</h3>
              <p className="text-[#9fa4b8] text-sm leading-relaxed">{b.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
