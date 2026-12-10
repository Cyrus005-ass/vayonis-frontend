"use client";

const stats = [
  { number: "14K+", label: "Créateurs Actifs", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, accent: false },
  { number: "2.4M+", label: "Posts Planifiés", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, accent: true },
  { number: "+185%", label: "Engagement Moyen", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, accent: false },
  { number: "8+", label: "Réseaux Connectés", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>, accent: false },
  { number: "4.9/5", label: "Note Utilisateurs", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>, accent: false },
];

export function StatsSection() {
  return (
    <section className="stats-overlap-section py-20 px-6">
      <div className="container max-w-[1140px] mx-auto">
        <div className="stats-grid-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {stats.map((s, i) => (
            <div key={i} className={`stat-card bg-[#212432]/40 border border-white/10 rounded-3xl p-6 text-center backdrop-blur-sm transition-all hover:border-[#3b82f6]/50 ${s.accent ? "active-accent border-[#3b82f6]/30" : ""}`}>
              <div className={`stat-icon-circle w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 ${s.accent ? "dark-circle bg-[#3b82f6]" : "bg-[#3b82f6]/20"}`}>
                {s.icon}
              </div>
              <h3 className="stat-number text-3xl lg:text-4xl font-bold text-white mb-1">{s.number}</h3>
              <p className="stat-label text-sm text-[#9fa4b8]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
