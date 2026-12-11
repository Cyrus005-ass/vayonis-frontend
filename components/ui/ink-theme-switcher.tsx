"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import gsap from "gsap";
import html2canvas from "html2canvas";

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
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const fromImgRef = useRef<HTMLImageElement | null>(null);
  const themeRef = useRef<Theme>("dark");
  const [theme, setTheme] = useState<Theme>("dark");
  const [capturing, setCapturing] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const stored = getStoredTheme();
    const initial: Theme = stored ?? "dark";
    themeRef.current = initial;
    setTheme(initial);
    root.dataset.theme = initial;

    const canvas = document.createElement("canvas");
    canvas.className = "ink-canvas fixed inset-0 z-[60] pointer-events-none";
    canvas.setAttribute("aria-hidden", "true");
    canvas.setAttribute("data-html2canvas-ignore", "");
    canvas.style.display = "none";
    document.body.appendChild(canvas);
    canvasRef.current = canvas;
    ctxRef.current = canvas.getContext("2d")!;

    return () => {
      canvas.remove();
    };
  }, []);

  const captureTheme = useCallback(async (t: Theme): Promise<HTMLImageElement | null> => {
    const root = document.documentElement;
    const currentTheme = root.dataset.theme;
    root.dataset.theme = t;

    try {
      const canvas = await html2canvas(document.body, {
        useCORS: true,
        logging: false,
        width: window.innerWidth * window.devicePixelRatio,
        height: window.innerHeight * window.devicePixelRatio,
      });
      const img = new Image();
      img.src = canvas.toDataURL();
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
      });
      return img;
    } finally {
      root.dataset.theme = currentTheme ?? "dark";
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setCapturing(true);
      const light = await captureTheme("light");
      const dark = await captureTheme("dark");
      if (!cancelled) {
        fromImgRef.current = themeRef.current === "dark" ? dark : light;
      }
      setCapturing(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [captureTheme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const current = themeRef.current;
    const to: Theme = current === "dark" ? "light" : "dark";
    themeRef.current = to;
    setTheme(to);
    saveTheme(to);

    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    const fromImg = fromImgRef.current;
    if (!canvas || !ctx || !fromImg) {
      root.dataset.theme = to;
      setAnimating(false);
      return;
    }

    setAnimating(true);

    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.display = "block";
    canvas.style.opacity = "1";

    ctx.drawImage(fromImg, 0, 0, canvas.width, canvas.height);

    root.dataset.theme = to;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxRadius = Math.hypot(canvas.width, canvas.height);

    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, 0, 0, Math.PI * 2);
    ctx.clip();

    gsap.to(
      { radius: 0 },
      {
        radius: maxRadius,
        duration: 0.8,
        ease: "power3.out",
        onUpdate: function () {
          const r = (this.target() as { radius: number }).radius;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(fromImg, 0, 0, canvas.width, canvas.height);
          ctx.beginPath();
          ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(0, 0, 0, 1)";
          ctx.fill();
        },
        onComplete: () => {
          ctx.restore();
          gsap.to(canvas, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
              canvas.style.display = "none";
              setAnimating(false);
            },
          });
        },
      }
    );
  }, [theme]);

  return (
    <button
      type="button"
      className="ink-theme-toggle icon-btn relative"
      aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
      disabled={animating || capturing}
    >
      {capturing ? (
        <span className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-current border-white/60 p-[2px]">
          <span className="block h-full w-full rounded-full bg-current animate-pulse" />
        </span>
      ) : theme === "dark" ? (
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
