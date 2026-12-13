import { describe, it, expect } from "vitest";
import { friendlyMessage } from "./api";

describe("friendlyMessage (V3.3)", () => {
  it("traduit les statuts en messages français fixes", () => {
    expect(friendlyMessage(401)).toBe("Votre session a expiré. Reconnectez-vous.");
    expect(friendlyMessage(403)).toBe("Action non autorisée.");
    expect(friendlyMessage(404)).toBe("Élément introuvable.");
    expect(friendlyMessage(405)).toBe("Le service est momentanément indisponible. Réessayez dans un instant.");
    expect(friendlyMessage(500)).toBe("Le service est momentanément indisponible. Réessayez dans un instant.");
    expect(friendlyMessage(503)).toBe("Le service est momentanément indisponible. Réessayez dans un instant.");
  });

  it("traduit les détails anglais connus et retombe sur un message générique FR", () => {
    expect(friendlyMessage(404, "Post not found")).toBe("Élément introuvable.");
    expect(friendlyMessage(409, "Post not found")).toBe("Publication introuvable.");
    expect(friendlyMessage(409, "Social account not found")).toBe("Compte social introuvable.");
    expect(friendlyMessage(422, "Post has no targets to publish to")).toBe(
      "Ajoutez au moins un réseau avant de publier."
    );
    expect(friendlyMessage(400, "Some other English error")).toBe("Une erreur est survenue. Réessayez.");
    expect(friendlyMessage(400)).toBe("Une erreur est survenue. Réessayez.");
  });

  it("ne laisse jamais passer Method Not Allowed", () => {
    expect(friendlyMessage(405, "Method Not Allowed")).not.toContain("Method Not Allowed");
  });
});
