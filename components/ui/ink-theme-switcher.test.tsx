import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { InkThemeSwitcher } from "./ink-theme-switcher";

const capture = vi.hoisted(() => vi.fn());
vi.mock("html2canvas-pro", () => ({ default: (...args: unknown[]) => capture(...args) }));

function mockMatchMedia(reduce: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: reduce,
    media: query,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false;
    },
  })) as typeof window.matchMedia;
}

describe("InkThemeSwitcher (U1)", () => {
  beforeEach(() => {
    capture.mockReset();
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    mockMatchMedia(false);
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    document.documentElement.removeAttribute("data-theme");
    localStorage.clear();
  });

  it("capture uniquement au clic et bascule 10 fois d'affilée", async () => {
    capture.mockResolvedValue(document.createElement("canvas"));
    render(<InkThemeSwitcher />);

    expect(capture).not.toHaveBeenCalled();

    const btn = await screen.findByRole("button", { name: "Passer en mode sombre" });
    for (let i = 0; i < 10; i++) {
      fireEvent.click(btn);
      await waitFor(() =>
        expect(document.documentElement.dataset.theme).toBe(i % 2 === 0 ? "dark" : "light")
      );
    }
    expect(capture).toHaveBeenCalledTimes(10);
    expect(localStorage.getItem("vayonis-theme")).toBe("light");
  });

  it("bascule le thème même si la capture échoue (repli immédiat)", async () => {
    capture.mockRejectedValue(new Error("unsupported color function oklab"));
    render(<InkThemeSwitcher />);

    const btn = await screen.findByRole("button", { name: "Passer en mode sombre" });
    fireEvent.click(btn);
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe("dark"));
    expect(console.warn).toHaveBeenCalled();

    fireEvent.click(btn);
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe("light"));
  });

  it("ne capture pas et bascule immédiatement avec prefers-reduced-motion", async () => {
    mockMatchMedia(true);
    render(<InkThemeSwitcher />);

    const btn = await screen.findByRole("button", { name: "Passer en mode sombre" });
    fireEvent.click(btn);
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe("dark"));
    expect(capture).not.toHaveBeenCalled();
  });
});
