"use client";

const team = [
  { name: "Lucas Moreau", role: "Lead AI Architect", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80", active: false },
  { name: "Inès Laurent", role: "Head of Growth", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80", active: true },
  { name: "David Mensah", role: "VP Engineering", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80", active: false },
  { name: "Maya Lin", role: "Creator Success Lead", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80", active: false },
];

export function TeamSection() {
  return (
    <section className="team-section py-24 px-6" id="team">
      <div className="container max-w-[1140px] mx-auto">
        <div className="section-header-center text-center mb-12">
          <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">NOTRE ÉQUIPE</span>
          <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">Les Esprits Derrière Vayonis</h2>
        </div>

        <div className="team-grid-4 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {team.map((t, i) => (
            <div key={i} className={`team-card relative group rounded-3xl overflow-hidden border border-white/10 bg-[#212432]/30 ${t.active ? "active-white border-[#3b82f6]/30" : ""}`}>
              <div className="team-avatar-wrap h-48 overflow-hidden">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="team-trapezoid p-5">
                <h4 className="text-white font-bold text-sm">{t.name}</h4>
                <span className="text-[#3b82f6] text-xs font-medium block mb-3">{t.role}</span>
                <div className="team-socials flex gap-2">
                  {["X", "in", "ig", "yt"].map((s) => (
                    <a key={s} href="#" className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-xs text-[#9fa4b8] hover:text-[#3b82f6] hover:border-[#3b82f6]/50 transition-colors">
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="carousel-dots flex justify-center gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`dot w-2 h-2 rounded-full transition-colors ${i === 1 ? "bg-[#3b82f6]" : "bg-white/30"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
