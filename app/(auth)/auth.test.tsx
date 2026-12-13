import { describe, it, expect, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
  }),
  usePathname: () => "/",
}));

import { render, screen } from "@testing-library/react";
import ConnexionPage from "@/app/(auth)/connexion/page";
import InscriptionPage from "@/app/(auth)/inscription/page";

function hasText(regex: RegExp) {
  return screen.getAllByText(regex).length > 0;
}

function hasInputLabel(regex: RegExp) {
  return screen.getAllByLabelText(regex, { selector: "input" }).length > 0;
}

describe("Page Connexion", () => {
  it("affiche le titre principal", () => {
    render(<ConnexionPage />);
    expect(hasText(/Bon retour sur Vayonis/)).toBe(true);
  });

  it("affiche le formulaire avec email et mot de passe", () => {
    render(<ConnexionPage />);
    expect(hasInputLabel(/Adresse e-mail/)).toBe(true);
    expect(hasInputLabel(/Mot de passe/)).toBe(true);
  });

  it("affiche le lien vers l'inscription", () => {
    render(<ConnexionPage />);
    expect(hasText(/Créer un compte gratuit/)).toBe(true);
  });

  it("affiche le bouton Google", () => {
    render(<ConnexionPage />);
    expect(hasText(/Continuer avec Google/)).toBe(true);
  });

  it("affiche le lien mot de passe oublié", () => {
    render(<ConnexionPage />);
    expect(hasText(/Mot de passe oublié/)).toBe(true);
  });

  it("affiche le logo VAYONIS", () => {
    render(<ConnexionPage />);
    expect(screen.getAllByAltText("VAYONIS").length).toBeGreaterThan(0);
  });
});

describe("Page Inscription", () => {
  it("affiche le titre principal", () => {
    render(<InscriptionPage />);
    expect(hasText(/Créer votre compte Vayonis/)).toBe(true);
  });

  it("affiche les champs nom, email et mot de passe", () => {
    render(<InscriptionPage />);
    expect(hasInputLabel(/Nom complet/)).toBe(true);
    expect(hasInputLabel(/Adresse e-mail/)).toBe(true);
    expect(hasInputLabel(/Mot de passe/)).toBe(true);
  });

  it("affiche le bouton Google", () => {
    render(<InscriptionPage />);
    expect(hasText(/S'inscrire avec Google/)).toBe(true);
  });

  it("affiche le lien vers la connexion", () => {
    render(<InscriptionPage />);
    expect(hasText(/Se connecter/)).toBe(true);
  });

  it("affiche le logo VAYONIS", () => {
    render(<InscriptionPage />);
    expect(screen.getAllByAltText("VAYONIS").length).toBeGreaterThan(0);
  });
});
