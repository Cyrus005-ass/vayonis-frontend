"use client";

import Link from "next/link";

export default function MotDePasseOubliePage() {
  return (
    <main className="bg-[#181a24] text-white min-h-screen py-8 px-4">
      <section className="max-w-[500px] mx-auto">
        <nav className="flex gap-4 mb-12 text-sm text-[#9fa4b8]">
          <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-white">Mot de passe oublié</span>
        </nav>

        <div className="auth-card rounded-3xl p-8 md:p-12 border border-white/10 bg-[#212432] backdrop-blur-sm shadow-2xl">
          <span className="section-eyebrow inline-block mb-4 text-xs font-bold uppercase tracking-wider text-[#3b82f6]">RÉCUPÉRATION DE COMPTE</span>
          <h1 className="text-3xl font-bold text-white mb-4">Mot de passe oublié</h1>
          <p className="text-[#9fa4b8] text-sm mb-8 leading-relaxed">
            Saisissez votre adresse e-mail ci-dessous. Nous vous enverrons un lien pour réinitialiser votre mot de passe.
          </p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="field-group">
              <label htmlFor="resetEmail" className="block text-xs font-medium text-[#9fa4b8] mb-2 uppercase tracking-wider">Adresse e-mail</label>
              <input
                type="email"
                id="resetEmail"
                placeholder="vous@exemple.com"
                required
                className="w-full px-4 py-3 rounded-xl border border-white/20 bg-[#212432]/50 text-white placeholder-[#9fa4b8] focus:outline-none focus:border-[#3b82f6]"
              />
            </div>

            <button type="submit" className="btn-pill btn-accent w-full flex items-center justify-center gap-3 px-6 py-4 text-sm font-semibold">
              <span>Envoyer le lien de réinitialisation</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[#9fa4b8]">
            Vous vous souvenez de votre mot de passe ?{" "}
            <Link href="/connexion" className="text-[#3b82f6] font-semibold hover:text-[#3b82f6]/80 transition-colors">
              Connectez-vous
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
