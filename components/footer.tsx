"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer border-t border-white/10 bg-[#090a0f]">
      <div className="container footer-grid px-6 py-12 max-w-[1140px] mx-auto">
        <div className="footer-col md:col-span-2 lg:col-span-1">
          <Link href="/" className="brand-logo inline-flex items-center gap-2 mb-4" aria-label="Accueil VAYONIS">
            <img className="logo-img" src="/V.png" alt="Logo Vayonis" width="38" height="36" />
            <span className="logo-text">VAYO<span>NIS</span></span>
          </Link>
          <p className="footer-about text-[#9fa4b8] text-sm mb-6 leading-relaxed">
            La plateforme SaaS nouvelle génération pour planifier, analyser et scaler votre présence sur tous les réseaux sociaux.
          </p>
          <ul className="footer-contact-list space-y-1 text-sm text-[#9fa4b8] mb-6">
            <li>📞 +33 1 86 95 42 10</li>
            <li>✉️ contact@vayonis.io</li>
          </ul>
          <div className="footer-socials flex gap-3">
            {["X", "in", "ig", "yt"].map((s) => (
              <a key={s} href="#" className={`w-8 h-8 rounded-lg flex items-center justify-center border border-white/10 text-xs font-bold transition-colors ${s === "in" ? "active border-[#3b82f6] text-[#3b82f6]" : "text-[#9fa4b8] hover:text-[#3b82f6] hover:border-[#3b82f6]/50"}`}>
                {s}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col lg:col-span-1">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Plateforme</h4>
          <ul className="footer-links space-y-2">
            {["Calendrier Éditorial", "Analytics & KPIs IA", "Studio Copywriting IA", "Tarifs & Plans", "Avis Clients"].map((item) => (
              <li key={item}><Link href="#services" className="text-[#9fa4b8] text-sm hover:text-white transition-colors">{item}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-col lg:col-span-1">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Liens Rapides</h4>
          <ul className="footer-links space-y-2">
            {["À Propos", "Études de Cas", "Notre Équipe", "Blog Social Media", "Contact & Support"].map((item, i) => (
              <li key={i}><a href={`#${i === 0 ? "about" : i === 1 ? "projects" : i === 2 ? "team" : i === 3 ? "blog" : "contact"}`} className="text-[#9fa4b8] text-sm hover:text-white transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col lg:col-span-1">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Articles Récents</h4>
          <div className="space-y-4">
            {[
              { date: "14 Nov 2026", title: "Algorithme Instagram 2026 : Guide Carrousels", img: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=120&q=80" },
              { date: "09 Nov 2026", title: "7 KPIs Indispensables Pour Vos Clients", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=120&q=80" },
            ].map((p, i) => (
              <div key={i} className="footer-post flex items-start gap-3">
                <img src={p.img} alt="Post" className="w-12 h-12 rounded-lg object-cover" />
                <div>
                  <span className="text-xs text-[#9fa4b8] block">{p.date}</span>
                  <Link href="#blog" className="text-sm text-[#9fa4b8] hover:text-white transition-colors">{p.title}</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="accent-stripe h-[2px] bg-[#3b82f6]" />

      <div className="footer-bottom py-6 border-t border-white/10">
        <div className="container footer-bottom-inner px-6 max-w-[1140px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#6b7280]">Copyright © 2026 VAYONIS. Tous droits réservés.</p>
          <div className="footer-legal flex gap-4">
            {[
              { label: "Confidentialité", href: "#" },
              { label: "CGU", href: "#" },
              { label: "Mentions légales", href: "#" },
              { label: "Suppression des données", href: "#" },
              { label: "Cookies", href: "#" },
            ].map((item, i) => (
              <a key={i} href={item.href} className="text-xs text-[#6b7280] hover:text-white transition-colors">{item.label}{i < 4 ? " ·" : null}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
