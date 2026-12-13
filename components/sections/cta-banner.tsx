"use client";

import Link from "next/link";
import Image from "next/image";

export function CtaBannerSection() {
  return (
    <section className="industry-cta-banner relative py-20 px-6 overflow-hidden">
      <div className="cta-banner-bg absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#2a2356] via-[#151826] to-[#0b3b42]">
        <Image
          src="/images/pourquoi.webp"
          alt="Équipe créative travaillant ensemble sur des contenus"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="cta-banner-overlay absolute inset-0 z-1" style={{
        background: "linear-gradient(180deg, rgba(17, 19, 27, 0.85) 0%, rgba(24, 26, 36, 0.95) 100%)",
      }} />
      <div className="cta-accent-wedge absolute bottom-0 left-0 w-full h-1 bg-[#3b82f6] z-2" />

      <div className="container cta-banner-inner relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 px-6">
        <div className="cta-banner-text text-center lg:text-left flex-1">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
            Automatisez Vos Réseaux &amp;<br />Boostez Votre Audience
          </h2>
        </div>
        <div className="cta-banner-action flex justify-center lg:justify-start">
          <Link href="/contact" className="btn-pill btn-white inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold text-[#181a24]">
            <span>Démarrer Maintenant</span>
            <span className="btn-circle-icon accent w-5 h-5 text-[10px] bg-[#3b82f6] text-white">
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
