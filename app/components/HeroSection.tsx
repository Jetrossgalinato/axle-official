"use client";

import { useEffect, useState, type ReactNode } from "react";

interface HeroSectionProps {
  children?: ReactNode;
  className?: string;
}

const GRADIENT =
  "radial-gradient(120% 100% at 50% 15%, #303030 0%, #292a29 25%, #212221 50%, #1c1d1c 75%, #181A18 100%)";

const BOTTOM_FADE =
  "linear-gradient(to bottom, rgba(24,26,24,0) 0%, rgba(24,26,24,0.02) 12%, rgba(24,26,24,0.08) 25%, rgba(24,26,24,0.2) 38%, rgba(24,26,24,0.38) 50%, rgba(24,26,24,0.6) 63%, rgba(24,26,24,0.8) 76%, rgba(24,26,24,0.94) 88%, #181A18 100%)";

const NOISE_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
const NOISE_URL = `url("data:image/svg+xml,${encodeURIComponent(NOISE_SVG)}")`;

export default function HeroSection({
  children,
  className = "",
}: HeroSectionProps) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setEntered(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      className={`relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 ${className}`}
      style={{ background: GRADIENT }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-overlay"
        style={{ backgroundImage: NOISE_URL, backgroundSize: "200px 200px" }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[45%]"
        style={{ background: BOTTOM_FADE }}
      />

      <div
        className={`relative z-10 flex w-full max-w-4xl flex-col items-center gap-8 rounded-3xl border border-white/10 bg-white/5 px-8 py-16 text-center shadow-md backdrop-blur-xl sm:px-16 sm:py-20 ${
          entered ? "hero-card-enter" : "opacity-0 translate-y-3"
        }`}
      >
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-neutral-50 sm:text-5xl md:text-6xl">
          Jetross Galinato
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          Software engineer crafting reliable products with clean design and
          careful detail.
        </p>

        <a
          href="#about"
          className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-accent px-7 text-sm font-medium text-white transition-colors duration-300 ease-out hover:bg-accent/90"
        >
          View work
        </a>
      </div>

      {children}
    </section>
  );
}
