import { describe, it, expect, vi } from "vitest";

const state = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/navigation", () => ({
  usePathname: () => state.pathname,
}));

vi.mock("@/components/ui/ink-theme-switcher", () => ({
  InkThemeSwitcher: () => null,
}));

import { render, screen, cleanup } from "@testing-library/react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";

describe("Chrome du site (V3.1)", () => {
  it("navbar absente sur /dashboard", () => {
    state.pathname = "/dashboard";
    render(<Navbar />);
    expect(screen.queryByRole("navigation", { name: "Navigation principale" })).toBeNull();
    cleanup();
  });

  it("navbar présente sur /contact", () => {
    state.pathname = "/contact";
    render(<Navbar />);
    expect(screen.getByRole("navigation", { name: "Navigation principale" })).not.toBeNull();
    cleanup();
  });

  it("navbar absente sur les sous-routes des pages app", () => {
    state.pathname = "/publications/nouvelles";
    render(<Navbar />);
    expect(screen.queryByRole("navigation", { name: "Navigation principale" })).toBeNull();
    cleanup();
  });

  it("footer absent sur /dashboard et présent sur /contact", () => {
    state.pathname = "/dashboard";
    const { container: c1 } = render(<Footer />);
    expect(c1.querySelector("footer")).toBeNull();
    cleanup();

    state.pathname = "/contact";
    const { container: c2 } = render(<Footer />);
    expect(c2.querySelector("footer")).not.toBeNull();
    cleanup();
  });
});
