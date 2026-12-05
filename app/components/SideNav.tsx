"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { useState } from "react";
import { useNav } from "./NavContext";

const LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
] as const;

type LinkId = (typeof LINKS)[number]["id"];

export default function SideNav() {
  const { active: tab } = useNav();
  const [active, setActive] = useState<LinkId>("projects");

  if (tab !== "info") {
    return null;
  }

  return (
    <aside
      aria-label="Section"
      className="fixed top-0 left-0 z-40 hidden h-full w-44 flex-col justify-center border-r border-white/10 px-5 md:flex"
    >
      <nav aria-label="Page sections">
        <ul className="flex flex-col gap-5">
          {LINKS.map((link) => {
            const isActive = active === link.id;

            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setActive(link.id)}
                  className={`group flex items-center gap-2 text-sm tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-neutral-100"
                      : "text-neutral-500 hover:text-neutral-300"
                  }`}
                >
                  <ArrowRight
                    aria-hidden
                    weight="regular"
                    size={14}
                    className={`shrink-0 text-accent transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    className={`border-b pb-0.5 transition-colors duration-200 ${
                      isActive
                        ? "border-accent"
                        : "border-transparent"
                    }`}
                  >
                    {link.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
