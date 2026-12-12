"use client";

import Link from "next/link";

export function PricingSection() {
  return (
    <section className="pricing-section py-24 px-6" id="pricing">
      <div className="container max-w-[1140px] mx-auto">
        <div className="section-header-center text-center mb-16">
          <span className="section-eyebrow inline-block mb-3 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">NOS OFFRES</span>
          <h2 className="section-heading text-3xl lg:text-4xl font-bold text-white mb-4">Des offres adaptées à vos usages</h2>
          <p className="section-text text-[#9fa4b8] text-lg max-w-2xl mx-auto leading-relaxed">
            Le détail des offres sera publié prochainement. Écrivez-nous pour toute question sur les possibilités de la plateforme.
          </p>
        </div>

        <div className="text-center">
          <Link href="/contact" className="btn-pill btn-accent inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold">
            <span>Nous contacter</span>
            <span className="btn-circle-icon w-5 h-5 text-[10px]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
