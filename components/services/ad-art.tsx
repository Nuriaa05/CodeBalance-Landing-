import type { ReactNode } from "react";
import type { AdHookId } from "@/lib/ad-plan";

/** Dibujo de cada mensaje, armado con las mismas formas planas del sitio. */
const drawings: Record<AdHookId, ReactNode> = {
  // Una etiqueta de precio con el descuento.
  oferta: (
    <>
      <path d="M22 34C52 20 70 44 88 72" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <g transform="rotate(12 130 104)">
        <path d="M66 92 100 54H206a12 12 0 0 1 12 12v54a12 12 0 0 1-12 12H100Z" fill="var(--cielo)" />
      </g>
      <g transform="rotate(-7 130 92)">
        <path d="M62 90 98 48H208a14 14 0 0 1 14 14v56a14 14 0 0 1-14 14H98Z" fill="var(--pomelo)" />
        <circle cx="96" cy="90" r="9" fill="var(--azul)" />
        <circle cx="140" cy="74" r="11" fill="none" stroke="var(--tinta)" strokeWidth="9" />
        <circle cx="184" cy="106" r="11" fill="none" stroke="var(--tinta)" strokeWidth="9" />
        <path d="M184 66 140 114" stroke="var(--tinta)" strokeWidth="9" strokeLinecap="round" />
      </g>
    </>
  ),
  // Una caja que se abre.
  novedad: (
    <>
      <path
        d="M120 8v22M64 22l12 18M176 22l-12 18M30 60l20 9M210 60l-20 9"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="120" cy="80" r="33" fill="#fff" />
      <path d="m120 58 6.5 13.2 14.6 2.1-10.5 10.3 2.4 14.5-13-6.8-13 6.8 2.4-14.5-10.5-10.3 14.6-2.1Z" fill="var(--azul)" />
      <path d="M60 98h120v58a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10Z" fill="var(--tinta)" />
      <path d="M60 98 36 122l48 12 36-36ZM180 98l24 24-48 12-36-36Z" fill="var(--azul)" />
    </>
  ),
  // Un lápiz y una regla a medio trabajo.
  proceso: (
    <>
      <path
        d="M26 128c26-44 52 26 78-10"
        fill="none"
        stroke="var(--cielo)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="2 15"
      />
      <g transform="rotate(-45 104 118)">
        <path d="m104 118 28-16h84a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-84Z" fill="var(--pomelo)" />
        <path d="m104 118 28-16v32Z" fill="var(--pomelo-suave)" />
        <path d="m104 118 11-6.3v12.6Z" fill="#fff" />
        <path d="M200 102h16a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-16Z" fill="var(--azul)" />
      </g>
      <rect x="22" y="140" width="196" height="30" rx="7" fill="var(--cielo)" />
      <path
        d="M42 140v13M62 140v9M82 140v13M102 140v9M122 140v13M142 140v9M162 140v13M182 140v9M202 140v13"
        stroke="var(--tinta)"
        strokeWidth="4"
      />
    </>
  ),
};

export function AdArt({ hook, className = "" }: { hook: AdHookId; className?: string }) {
  return (
    <svg viewBox="0 0 240 176" className={className} aria-hidden="true">
      {drawings[hook]}
    </svg>
  );
}
