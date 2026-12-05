"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

interface HeroSectionProps {
  children?: ReactNode;
  className?: string;
}

const CONTACT_LINKS = [
  { label: "github", href: "https://github.com/jetrossneri" },
  { label: "linkedin", href: "https://www.linkedin.com/in/jetrossneri" },
  { label: "instagram", href: "https://www.instagram.com/jetrossneri" },
] as const;

const GRADIENT =
  "radial-gradient(120% 100% at 50% 15%, #303030 0%, #292a29 25%, #212221 50%, #1c1d1c 75%, #181A18 100%)";

const BOTTOM_FADE =
  "linear-gradient(to bottom, rgba(24,26,24,0) 0%, rgba(24,26,24,0.02) 12%, rgba(24,26,24,0.08) 25%, rgba(24,26,24,0.2) 38%, rgba(24,26,24,0.38) 50%, rgba(24,26,24,0.6) 63%, rgba(24,26,24,0.8) 76%, rgba(24,26,24,0.94) 88%, #181A18 100%)";

const NOISE_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
const NOISE_URL = `url("data:image/svg+xml,${encodeURIComponent(NOISE_SVG)}")`;

const PORTRAIT_MASK =
  "linear-gradient(to bottom, #000 0%, #000 58%, rgba(0,0,0,0.85) 74%, rgba(0,0,0,0.4) 88%, transparent 100%)";

const CARD_BOTTOM_FADE =
  "linear-gradient(to bottom, #000 0%, #000 78%, rgba(0,0,0,0.65) 90%, transparent 100%)";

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
      className={`relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden px-6 pt-28 pb-16 ${className}`}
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
        className={`relative z-10 w-full max-w-4xl pt-16 ${
          entered ? "hero-card-enter" : "opacity-0 translate-y-3"
        }`}
      >
        <div
          className="relative z-10"
          style={{
            maskImage: CARD_BOTTOM_FADE,
            WebkitMaskImage: CARD_BOTTOM_FADE,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        >
          <div className="rounded-[1.25rem] bg-gradient-to-b from-[#cfcfcf] via-[#8a8a8a] to-[#5a5a5a] p-px shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex min-h-[22rem] flex-col overflow-hidden rounded-[1.2rem] bg-[#181A18] sm:min-h-[24rem] md:min-h-[26rem]">
              <div
                aria-hidden
                className="relative flex h-11 shrink-0 items-center px-3.5"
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

              <div className="relative grid flex-1 grid-cols-1 items-center px-8 pt-40 pb-12 sm:grid-cols-[0.95fr_1.05fr] sm:px-8 sm:pt-6 sm:pb-10 md:px-10">
                <div className="hidden sm:block" aria-hidden />

                <div className="relative mx-auto flex w-full max-w-md flex-col items-center justify-center text-center sm:mx-0 sm:items-start sm:text-left">
                  <h1 className="text-[2rem] font-semibold tracking-tight text-neutral-50 sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                    Jetross Galinato
                  </h1>

                  <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-400">
                    Software engineer crafting reliable products with clean
                    design and careful detail.
                  </p>

                  <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:justify-start">
                    {CONTACT_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-sm tracking-wide text-neutral-300 transition-colors duration-200 hover:text-neutral-50 focus-visible:text-neutral-50"
                        >
                          <span className="relative inline-block pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-out after:content-[''] group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
                            {link.label}
                          </span>
                          <ArrowUpRight
                            aria-hidden
                            weight="regular"
                            size={14}
                            className="text-accent"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute top-0 left-1/2 z-30 w-[min(72%,20rem)] -translate-x-1/2 sm:left-6 sm:w-[22rem] sm:translate-x-0 md:left-8 md:w-[24rem]"
          style={{
            maskImage: PORTRAIT_MASK,
            WebkitMaskImage: PORTRAIT_MASK,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.4))",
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
      </div>

      {children}
    </section>
  );
}
