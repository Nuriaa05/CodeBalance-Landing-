"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { NeedId } from "@/lib/brief";

type BriefContextValue = {
  /** Lo que hay apoyado en la balanza, incluida la animación de entrada. */
  needs: readonly NeedId[];
  /** Lo que eligió la persona. Queda vacío hasta que toca algo. */
  chosenNeeds: readonly NeedId[];
  touched: boolean;
  /** Suma una pesa de la animación de entrada, sin contarla como elección. */
  seed: (id: NeedId) => void;
  toggle: (id: NeedId, origin: "balanza" | "contacto") => void;
};

const BriefContext = createContext<BriefContextValue | null>(null);
const NO_NEEDS: readonly NeedId[] = [];

type BriefState = { needs: readonly NeedId[]; touched: boolean };

export function BriefProvider({ children }: { children: ReactNode }) {
  const [{ needs, touched }, setBrief] = useState<BriefState>({ needs: NO_NEEDS, touched: false });

  const seed = useCallback((id: NeedId) => {
    setBrief((prev) =>
      prev.touched || prev.needs.includes(id) ? prev : { ...prev, needs: [...prev.needs, id] }
    );
  }, []);

  const toggle = useCallback((id: NeedId, origin: "balanza" | "contacto") => {
    setBrief((prev) => {
      // En el contacto las pesas de muestra no cuentan: se arranca de cero.
      const base = !prev.touched && origin === "contacto" ? NO_NEEDS : prev.needs;
      return {
        touched: true,
        needs: base.includes(id) ? base.filter((need) => need !== id) : [...base, id],
      };
    });
  }, []);

  const value = useMemo(
    () => ({ needs, chosenNeeds: touched ? needs : NO_NEEDS, touched, seed, toggle }),
    [needs, seed, toggle, touched]
  );

  return <BriefContext.Provider value={value}>{children}</BriefContext.Provider>;
}

export function useBrief() {
  const value = useContext(BriefContext);
  if (!value) throw new Error("useBrief necesita un BriefProvider");
  return value;
}
