"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { isSiteChromeHidden } from "@/lib/site-chrome";

const platformLinks = [
  { label: "Fonctionnalités", href: "/services" },
  { label: "Campagnes", href: "/campagnes" },
  { label: "Contact", href: "/contact" },
];

const quickLinks = [
  { label: "À propos", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Confidentialité", href: "/politique-confidentialite" },
  { label: "CGU", href: "/conditions-utilisation" },
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Suppression des données", href: "/suppression-donnees" },
  { label: "Cookies", href: "/cookies" },
];

export default function Footer() {
  const pathname = usePathname();
  if (isSiteChromeHidden(pathname)) {
    return null;
  }

  return (
    <footer className="border-t border-[var(--vs-border-subtle)] bg-[var(--vs-bg-footer)]">
      <div className="mx-auto grid max-w-[1140px] gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="brand-logo mb-4" aria-label="Accueil VAYONIS">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-img" src="/V.png" alt="Logo Vayonis" width="38" height="36" />
            <span className="logo-text">VAYO<span>NIS</span></span>
          </Link>
          <p className="mb-6 text-sm leading-relaxed text-[var(--vs-text-muted)]">
            La plateforme pour planifier, publier et analyser vos réseaux sociaux depuis un seul espace.
          </p>
          <a
            href="mailto:contact@vayonis.io"
            className="inline-flex items-center gap-2 text-sm text-[var(--vs-text-muted)] transition-colors hover:text-[var(--vs-text-white)]"
          >
            <Mail width="16" height="16" aria-hidden="true" />
            contact@vayonis.io
          </a>
        </div>

        <nav aria-label="Plateforme">
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--vs-text-white)]">Plateforme</h4>
          <ul className="space-y-2">
            {platformLinks.map((item) => (
              <li key={item.href + item.label}>
                <Link href={item.href} className="text-sm text-[var(--vs-text-muted)] transition-colors hover:text-[var(--vs-text-white)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Liens rapides">
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--vs-text-white)]">Liens rapides</h4>
          <ul className="space-y-2">
            {quickLinks.map((item) => (
              <li key={item.href + item.label}>
                <Link href={item.href} className="text-sm text-[var(--vs-text-muted)] transition-colors hover:text-[var(--vs-text-white)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-[var(--vs-border-subtle)]">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-[var(--vs-text-muted)] sm:flex-row">
          <p>© 2026 VAYONIS. Tous droits réservés.</p>
          <nav aria-label="Informations légales" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-[var(--vs-text-white)]">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
