"use client";

import Image from "next/image";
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

const PORTRAIT_MASK =
  "linear-gradient(to bottom, #000 0%, #000 52%, rgba(0,0,0,0.85) 68%, rgba(0,0,0,0.35) 84%, transparent 100%)";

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
      className={`relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden px-6 pt-32 pb-20 ${className}`}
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
        className={`relative z-10 w-full max-w-5xl ${
          entered ? "hero-card-enter" : "opacity-0 translate-y-3"
        }`}
      >
        <div
          className="pointer-events-none absolute top-0 left-1/2 z-20 w-[min(72%,20rem)] -translate-x-1/2 -translate-y-[26%] sm:left-6 sm:w-72 sm:translate-x-0 sm:-translate-y-[24%] md:left-10 md:w-80 lg:w-[22rem]"
          style={{
            maskImage: PORTRAIT_MASK,
            WebkitMaskImage: PORTRAIT_MASK,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        >
          <Image
            src="/profile.png"
            alt="Portrait of Jetross Galinato"
            width={896}
            height={1200}
            priority
            className="h-auto w-full select-none"
          />
        </div>

        <div className="relative z-10 flex min-h-[24rem] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-md backdrop-blur-xl sm:min-h-[26rem] md:min-h-[28rem]">
          <div
            aria-hidden
            className="flex h-11 shrink-0 items-center border-b border-white/10 px-4"
          >
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[#FF5F56]" />
              <span className="size-3 rounded-full bg-[#FFBD2E]" />
              <span className="size-3 rounded-full bg-[#27C93F]" />
            </div>
          </div>

          <div className="grid flex-1 grid-cols-1 items-center px-8 pt-44 pb-14 sm:grid-cols-[0.95fr_1.05fr] sm:px-10 sm:pt-12 sm:pb-16 md:px-14">
            <div className="hidden sm:block" aria-hidden />

            <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6 text-center sm:mx-0 sm:max-w-lg sm:items-start sm:justify-center sm:text-left">
              <h1 className="text-4xl font-semibold tracking-tight text-neutral-50 sm:text-5xl md:text-6xl">
                Jetross Galinato
              </h1>

              <p className="text-base leading-relaxed text-neutral-400 sm:text-lg">
                Software engineer crafting reliable products with clean design
                and careful detail.
              </p>

              <a
                href="#about"
                className="mt-1 inline-flex h-11 items-center justify-center rounded-full bg-accent px-7 text-sm font-medium text-white transition-colors duration-300 ease-out hover:bg-accent/90"
              >
                View work
              </a>
            </div>
          </div>
        </div>
      </div>

      {children}
    </section>
  );
}
