"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import gsap from "gsap";
import html2canvas from "html2canvas-pro";

type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "vayonis-theme";

function getStoredTheme(): Theme | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function saveTheme(theme: Theme): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
}

export function InkThemeSwitcher() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<Theme>("light");
  const [theme, setTheme] = useState<Theme>("light");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const preset = root.dataset.theme;
    const initial: Theme =
      preset === "light" || preset === "dark" ? preset : (getStoredTheme() ?? "light");
    root.dataset.theme = initial;
    themeRef.current = initial;
    setTheme(initial);

    const canvas = document.createElement("canvas");
    canvas.className = "ink-canvas fixed inset-0 z-[60] pointer-events-none";
    canvas.setAttribute("aria-hidden", "true");
    canvas.setAttribute("data-html2canvas-ignore", "");
    canvas.style.display = "none";
    document.body.appendChild(canvas);
    canvasRef.current = canvas;

    return () => {
      canvas.remove();
      canvasRef.current = null;
    };
  }, []);

  function applyTheme(next: Theme) {
    themeRef.current = next;
    setTheme(next);
    document.documentElement.dataset.theme = next;
    saveTheme(next);
  }

  function playOverlay(snapshot: HTMLCanvasElement, x: number, y: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d", { willReadFrequently: true });
    } catch {
      return;
    }
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.display = "block";
    canvas.style.opacity = "1";

    const draw = (radius: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(snapshot, 0, 0, canvas.width, canvas.height);
      if (radius > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x * dpr, y * dpr, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    draw(0);
    const state = { radius: 0 };
    gsap.to(state, {
      radius: Math.hypot(canvas.width, canvas.height),
      duration: 0.6,
      ease: "power2.out",
      onUpdate: () => draw(state.radius),
      onComplete: () => {
        canvas.style.display = "none";
      },
    });
  }

  async function toggle(e: ReactMouseEvent) {
    if (busy) return;
    setBusy(true);
    const next: Theme = themeRef.current === "dark" ? "light" : "dark";
    let snapshot: HTMLCanvasElement | null = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      try {
        snapshot = await html2canvas(document.body, { scale: 0.5, useCORS: true, logging: false });
      } catch (err) {
        console.warn("[theme] capture impossible, bascule immédiate", err);
      }
    }
    applyTheme(next);
    if (snapshot) playOverlay(snapshot, e.clientX, e.clientY);
    setBusy(false);
  }

  return (
    <button
      type="button"
      className="ink-theme-toggle icon-btn relative"
      aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
      aria-pressed={theme === "dark"}
      onClick={toggle}
      disabled={busy}
    >
      {theme === "dark" ? (
        <svg className="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg className="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  );
}
