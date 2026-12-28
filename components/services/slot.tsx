import type { ReactNode } from "react";

/** Hace lugar de a poco, para que la muestra crezca en vez de saltar. */
export function Slot({ isOn, children }: { isOn: boolean; children: ReactNode }) {
  return (
    <div
      inert={!isOn}
      className={`grid shrink-0 transition-[grid-template-rows,opacity] duration-500 ease-suave ${
        isOn ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}
