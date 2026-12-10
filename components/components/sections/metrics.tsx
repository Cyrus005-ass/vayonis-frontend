"use client";

const metrics = [
  { value: "94%", label: "Satisfaction Clients", offset: "19.6" },
  { value: "62%", label: "Gain de Temps Hebdo", offset: "124.1" },
  { value: "88%", label: "Portée Organique", offset: "39.2" },
  { value: "91%", label: "Rétention Agences", offset: "29.4" },
];

export function MetricsSection() {
  return (
    <section className="video-metrics-section py-24 px-6">
      <div className="video-banner-area relative h-96 rounded-3xl overflow-hidden" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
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
        <div className="container video-center-content absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
          <div className="video-outlined-word text-[#3b82f6] text-xs font-bold uppercase tracking-widest mb-4">WATCH&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;DEMO</div>
          <div className="video-bracket-frame mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">Découvrez Vayonis en Action</h2>
            <p className="text-[#9fa4b8] text-lg max-w-lg mx-auto">Visualisez en 90 secondes comment planifier un mois complet de contenu multi-réseaux avec notre moteur IA.</p>
          </div>
          <a href="#pricing" className="btn-pill btn-accent inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold">
            <span>Tester Maintenant</span>
            <span className="btn-circle-icon w-5 h-5 text-[10px]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      <div className="container mt-16">
        <div className="metrics-white-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m, i) => (
            <div key={i} className="gauge-item text-center">
              <div className="circular-gauge relative w-24 h-24 mx-auto mb-3">
                <svg viewBox="0 0 120 120" className="w-full h-full">
                  <circle className="gauge-bg" cx="60" cy="60" r="52" stroke="white/10" strokeWidth="8" fill="none" />
                  <circle className="gauge-fill" cx="60" cy="60" r="52" stroke="#3b82f6" strokeWidth="8" fill="none" strokeLinecap="round" style={{ strokeDasharray: "326.7", strokeDashoffset: m.offset }} />
                </svg>
                <span className="gauge-value absolute inset-0 flex items-center justify-center text-xl font-bold text-white">{m.value}</span>
              </div>
              <h4 className="text-white font-semibold text-sm">{m.label}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
