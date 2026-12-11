"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import gsap from "gsap";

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
  const [theme, setTheme] = useState<Theme>("dark");
  const [isWebGL, setIsWebGL] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const stored = getStoredTheme();
    const initial = stored ?? "dark";
    setTheme(initial);
    root.dataset.theme = initial;

    const canvas = document.createElement("canvas");
    canvas.className = "ink-canvas absolute inset-0 z-[60] pointer-events-none";
    canvas.setAttribute("aria-hidden", "true");
    canvas.setAttribute("data-html2canvas-ignore", "");
    canvas.style.display = "none";
    document.body.appendChild(canvas);
    canvasRef.current = canvas;

    const gl = canvas.getContext("webgl2");
    setIsWebGL(!!gl);

    return () => {
      canvas.remove();
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const current = root.dataset.theme === "dark" ? "dark" : "light";
    const to: Theme = current === "dark" ? "light" : "dark";
    setTheme(to);
    saveTheme(to);

    root.dataset.theme = to;
    setAnimating(true);

    if (isWebGL && canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.style.display = "block";
      const ctx = canvas.getContext("webgl2")!;
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      ctx.clearColor(0, 0, 0, 1);
      ctx.clear(ctx.COLOR_BUFFER_BIT);

      gsap.to(canvas, {
        opacity: 1,
        duration: 0.1,
        onComplete: () => {
          gsap.to(canvas, {
            opacity: 0,
            duration: 0.4,
            onComplete: () => {
              canvas.style.display = "none";
              setAnimating(false);
            },
          });
        },
      });
    } else {
      root.classList.add("theme-fade");
      root.style.setProperty("--theme-fade", "0.45s");
      gsap.to({}, {
        duration: 0.45,
        onComplete: () => {
          root.classList.remove("theme-fade");
          root.style.removeProperty("--theme-fade");
          setAnimating(false);
        },
      });
    }
  }, [isWebGL]);

  return (
    <button
      type="button"
      className="ink-theme-toggle icon-btn"
      aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
      disabled={animating}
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
  );
}
