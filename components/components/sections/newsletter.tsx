"use client";

import Link from "next/link";

export function NewsletterSection() {
  return (
    <section className="contact-newsletter-section py-24 px-6" id="contact">
      <div className="container max-w-[1140px] mx-auto">
        <div className="newsletter-box rounded-3xl p-8 md:p-12 border border-white/10 bg-[#11131b] backdrop-blur-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="newsletter-text text-center lg:text-left">
            <span className="section-eyebrow dark-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">NEWSLETTER HEBDO</span>
            <h3 className="text-2xl font-bold text-white mb-3">Recevez Nos Playbooks Social Media &amp; Nouveautés IA</h3>
            <p className="text-[#9fa4b8] text-sm">Rejoignez +18 000 community managers et créateurs chaque mardi matin.</p>
          </div>
          <form className="newsletter-form flex flex-col sm:flex-row gap-3 w-full sm:w-auto max-w-[400px]" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Votre adresse email professionnelle..." required className="flex-1 px-5 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]" />
            <button type="submit" className="btn-pill btn-dark px-6 py-3 text-sm font-semibold text-[#181a24] bg-[#f3f5f9]">
              <span>S'inscrire</span>
              <span className="btn-circle-icon accent w-4 h-4 text-[9px] bg-[#3b82f6] text-white">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            </button>
          </form>
        </div>

        <div className="contact-grid-2 mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="contact-info-side">
            <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">CONTACTEZ-NOUS</span>
            <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">Parlons de Votre Stratégie Digitale</h2>
            <p className="section-text text-[#9fa4b8] text-lg mb-8 leading-relaxed">
              Une question sur nos offres Agence, une démo personnalisée ou une intégration API sur mesure ? Notre équipe vous répond sous 2 heures.
            </p>

            <div className="contact-cards-list space-y-4">
              {[
                { icon: "📍", title: "Siège & Studio", text: "48 Avenue de l'Innovation, 75008 Paris" },
                { icon: "✉️", title: "Email Direct", text: "contact@vayonis.io" },
                { icon: "📞", title: "Assistance Commerciale", text: "+33 1 86 95 42 10" },
              ].map((c, i) => (
                <div key={i} className="contact-mini-card flex items-start gap-3 p-4 rounded-2xl border border-white/10 bg-[#212432]/30">
                  <span className="contact-badge text-lg flex-shrink-0">{c.icon}</span>
                  <div>
                    <strong className="text-white text-sm block">{c.title}</strong>
                    <span className="text-xs text-[#9fa4b8]">{c.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="contact-form-card rounded-3xl p-8 border border-white/10 bg-[#212432]/30 backdrop-blur-sm" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-xl font-bold text-white mb-6">Envoyez-nous un Message</h3>
            <div className="form-row-2 grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Nom complet *" required className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]" />
              <input type="email" placeholder="Email professionnel *" required className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]" />
            </div>
            <div className="form-row-2 grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Entreprise / Compte @handle" className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]" />
              <select className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]">
                <option value="pro">Forfait Pro (49€/mois)</option>
                <option value="starter">Forfait Créateur (19€/mois)</option>
                <option value="agency">Forfait Agence (119€/mois)</option>
                <option value="demo">Demande de Démo Live</option>
              </select>
            </div>
            <textarea rows={4} placeholder="Décrivez vos objectifs social media..." required className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6] mb-4" />
            <button type="submit" className="btn-pill btn-accent w-full flex items-center justify-center gap-3 px-6 py-3 text-sm font-semibold">
              <span>Envoyer la Demande</span>
              <span className="btn-circle-icon w-5 h-5 text-[10px]">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            </button>
            <p className="form-feedback text-xs text-[#3b82f6] mt-3 text-center"></p>
          </form>
        </div>
      </div>
    </section>
  );
}
