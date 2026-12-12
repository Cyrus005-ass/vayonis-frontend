"use client";

const features = [
  { title: "Publication multi-réseaux", label: "Un seul calendrier pour tous vos comptes connectés", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.6" y1="13.5" x2="15.4" y2="17.5" /><line x1="15.4" y1="6.5" x2="8.6" y2="10.5" /></svg>, accent: false },
  { title: "Calendrier éditorial", label: "Préparez et programmez vos contenus à l'avance", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>, accent: true },
  { title: "Analytics intégrés", label: "Suivez vos performances au même endroit", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>, accent: false },
  { title: "Bibliothèque de médias", label: "Retrouvez vos visuels et vidéos au même endroit", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>, accent: false },
  { title: "Validation simplifiée", label: "Partagez vos aperçus avant publication", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>, accent: false },
];

export function StatsSection() {
  return (
    <section className="stats-overlap-section py-20 px-6">
      <div className="container max-w-[1140px] mx-auto">
        <div className="stats-grid-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {features.map((s, i) => (
            <div key={i} className={`stat-card bg-[#212432]/40 border border-white/10 rounded-3xl p-6 text-center backdrop-blur-sm transition-all hover:border-[#3b82f6]/50 ${s.accent ? "active-accent border-[#3b82f6]/30" : ""}`}>
              <div className={`stat-icon-circle w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 ${s.accent ? "dark-circle bg-[#3b82f6]" : "bg-[#3b82f6]/20"}`}>
                {s.icon}
              </div>
              <h3 className="stat-number text-lg font-bold text-white mb-1 leading-snug">{s.title}</h3>
              <p className="stat-label text-sm text-[#9fa4b8]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
