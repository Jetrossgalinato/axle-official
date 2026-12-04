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
  "linear-gradient(to bottom, #000 0%, #000 48%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.25) 88%, transparent 100%)";

const TITLEBAR_HORIZONTAL =
  "linear-gradient(90deg, #4f5558 0%, #646b6f 16%, #7D8488 38%, #9aa1a5 50%, #7D8488 62%, #646b6f 84%, #4f5558 100%)";

const TITLEBAR_VERTICAL =
  "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.1) 28%, rgba(0,0,0,0.06) 62%, rgba(0,0,0,0.22) 100%)";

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
          className="pointer-events-none absolute top-10 left-1/2 z-20 w-[min(70%,19rem)] -translate-x-1/2 -translate-y-[42%] sm:left-8 sm:w-72 sm:translate-x-0 sm:-translate-y-[38%] md:left-12 md:w-[19.5rem] lg:w-[21rem]"
          style={{
            maskImage: PORTRAIT_MASK,
            WebkitMaskImage: PORTRAIT_MASK,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.45))",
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

        <div className="relative z-10 rounded-[1.35rem] bg-gradient-to-b from-[#d9d9d9] via-[#8f8f8f] to-[#5f5f5f] p-px shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.08)]">
          <div className="flex min-h-[24rem] flex-col overflow-hidden rounded-[1.3rem] bg-[#181A18] sm:min-h-[26rem] md:min-h-[28rem]">
            <div
              aria-hidden
              className="relative flex h-[2.65rem] shrink-0 items-center px-3.5"
              style={{
                backgroundImage: `${TITLEBAR_VERTICAL}, ${TITLEBAR_HORIZONTAL}`,
              }}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/70" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-black/35" />

              <div className="relative z-10 flex items-center gap-[7px]">
                <span className="size-[12px] rounded-full bg-[#FF5F56] ring-1 ring-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.25)]" />
                <span className="size-[12px] rounded-full bg-[#FFBD2E] ring-1 ring-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.25)]" />
                <span className="size-[12px] rounded-full bg-[#27C93F] ring-1 ring-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.25)]" />
              </div>
            </div>

            <div className="relative grid flex-1 grid-cols-1 items-center px-8 pt-44 pb-14 sm:grid-cols-[0.9fr_1.1fr] sm:px-10 sm:pt-10 sm:pb-14 md:px-14">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-black/40 to-transparent"
              />

              <div className="hidden sm:block" aria-hidden />

              <div className="relative mx-auto flex w-full max-w-md flex-col items-center gap-5 text-center sm:mx-0 sm:max-w-lg sm:items-start sm:justify-center sm:gap-6 sm:text-left">
                <h1 className="text-4xl font-semibold tracking-tight text-neutral-50 sm:text-5xl md:text-[3.25rem] md:leading-[1.05]">
                  Jetross Galinato
                </h1>

                <p className="max-w-md text-base leading-relaxed text-neutral-400 sm:text-lg">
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
      </div>

      {children}
    </section>
  );
}
