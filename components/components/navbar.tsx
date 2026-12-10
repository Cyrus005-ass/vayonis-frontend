"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const pathname = usePathname();

  useEffect(() => {
    const stored = localStorage.getItem("vayonis-theme");
    const initial = (stored === "light" ? "light" : "dark") as "light" | "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("vayonis-theme", next);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const navLinks = [
    { href: "#home", label: "Accueil" },
    { href: "#about", label: "À propos" },
    { href: "#services", label: "Services" },
    { href: "#projects", label: "Campagnes" },
    { href: "/tarifs", label: "Tarifs" },
    { href: "#testimonials", label: "Avis" },
    { href: "#blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="navbar" aria-label="Navigation principale">
      <div className="container nav-inner">
        <Link href="/" className="brand-logo" aria-label="Accueil VAYONIS">
          <img className="logo-img" src="/V.png" alt="Logo Vayonis" width="38" height="36" />
          <span className="logo-text">VAYO<span>NIS</span></span>
        </Link>

        <ul className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={isActive(item.href) ? "active" : ""}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="icon-btn" aria-label="Rechercher">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className="icon-btn cart-btn" aria-label="Notifications">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="cart-badge">3</span>
          </button>
          <button
            className="icon-btn theme-toggle"
            id="themeToggle"
            type="button"
            aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <>
                <svg className="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              </>
            ) : (
              <>
                <svg className="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              </>
            )}
          </button>

          <div className="user-account-dropdown" id="userAccountDropdown">
            <button
              type="button"
              className="btn-pill btn-accent user-account-btn"
              id="userAccountBtn"
              aria-expanded={userOpen}
              aria-haspopup="true"
              onClick={() => setUserOpen(!userOpen)}
            >
              <span className="btn-label-desktop">Compte utilisateur</span>
              <span className="btn-circle-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
            </button>
            <div className={`user-dropdown-menu${userOpen ? " open" : ""}`} role="menu">
              <div className="user-dropdown-header">
                <strong>Espace Vayonis</strong>
                <span>Gérez vos réseaux sociaux</span>
              </div>
              <Link href="/connexion" className="user-dropdown-item" role="menuitem">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
                <span>Se connecter</span>
              </Link>
              <Link href="/inscription" className="user-dropdown-item highlight" role="menuitem">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                <span>S'inscrire</span>
              </Link>
            </div>
          </div>

          <button
            className="icon-btn nav-toggle"
            id="navToggle"
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
