"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type NavOption = "work" | "info";

type NavContextValue = {
  active: NavOption;
  setActive: (option: NavOption) => void;
};

const NavContext = createContext<NavContextValue | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<NavOption>("info");

  return (
    <NavContext.Provider value={{ active, setActive }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  const context = useContext(NavContext);
  if (!context) {
    throw new Error("useNav must be used within NavProvider");
  }
  return context;
}
