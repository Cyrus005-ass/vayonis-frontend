"use client";

import Link from "next/link";

export function HeroSection() {
  return (
    <header className="hero-wrapper relative z-10" id="home">
      <div className="hero-bg absolute inset-0 z-0" style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1920&q=85'), url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1920&q=85')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }} />
      <div className="hero-overlay absolute inset-0 z-1" style={{
        background: "linear-gradient(180deg, rgba(17, 19, 27, 0.70) 0%, rgba(24, 26, 36, 0.90) 100%)",
      }} />

      <div className="hero-content relative z-5 flex flex-col lg:flex-row items-center justify-between py-20 px-6 max-w-[1140px] mx-auto">
        <div className="hero-center-box text-center lg:text-left max-w-2xl">
          <button className="slider-arrow slider-prev hidden lg:block" aria-label="Slide Précédent">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="hero-title-bracket-row flex items-center justify-center lg:justify-start gap-6 mb-4">
            <span className="bracket-left w-3 h-[2px] bg-[#3b82f6] relative" />
            <h1 className="hero-title-masked text-5xl lg:text-7xl font-bold leading-tight tracking-tighter text-transparent bg-clip-text bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1400&q=85')]">
              Social Media
            </h1>
            <span className="bracket-right w-3 h-[2px] bg-[#3b82f6] relative" />
          </div>

          <p className="hero-subtitle text-lg lg:text-xl text-white mb-4 font-semibold">
            Propulsez Votre Influence Digitale
          </p>
          <p className="hero-desc text-white/90 text-lg mb-8 max-w-lg mx-auto lg:mx-0">
            Planifiez vos publications multi-réseaux, analysez vos performances en temps réel et
            automatisez votre croissance avec le cockpit tout-en-un Vayonis.
          </p>

          <div className="hero-cta-group flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-4">
            <Link href="#services" className="btn-pill btn-accent flex items-center gap-3 px-8 py-4 text-sm font-semibold">
              <span>Découvrir Vayonis</span>
              <span className="btn-circle-icon w-6 h-6 text-xs">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            </Link>
            <button className="hero-play-trigger flex items-center gap-2 px-8 py-4 text-sm font-semibold text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors" aria-label="Voir la démo">
              <span className="play-ring flex items-center justify-center w-6 h-6 rounded-full bg-white">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="#ffffff">
                  <polygon points="8 5 19 12 8 19 8 5" />
                </svg>
              </span>
              <span className="play-label">Démo Produit</span>
            </button>
          </div>
        </div>

        <button className="slider-arrow slider-next hidden lg:block" aria-label="Slide Suivant">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </header>
  );
}
