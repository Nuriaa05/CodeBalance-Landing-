"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { NEEDS, type NeedId } from "@/lib/brief";
import { createBalanceEngine, type BalanceEngine } from "./balance-engine";

type BalanceScaleProps = {
  needs: readonly NeedId[];
  onRemove: (id: NeedId) => void;
  onTilt: (tilt: number) => void;
};

/**
 * Parte visual de la balanza. Es decorativa para lectores de pantalla: los
 * botones de abajo hacen lo mismo y el estado se anuncia en texto.
 */
export function BalanceScale({ needs, onRemove, onTilt }: BalanceScaleProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const fulcrumRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<BalanceEngine | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const beam = beamRef.current;
    const fulcrum = fulcrumRef.current;
    if (!stage || !beam || !fulcrum) return;

    const blocks = new Map<NeedId, HTMLElement>();
    for (const el of beam.querySelectorAll<HTMLElement>("[data-pesa]")) {
      blocks.set(el.dataset.pesa as NeedId, el);
    }

    const engine = createBalanceEngine({ stage, beam, fulcrum, blocks, onTilt });
    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [onTilt]);

  useEffect(() => {
    engineRef.current?.sync(needs);
  }, [needs, onTilt]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("[data-pesa]")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    engineRef.current?.push(event.clientX < rect.left + rect.width / 2 ? -1 : 1);
  };
  const release = () => engineRef.current?.push(0);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      onPointerDown={handlePointerDown}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      className="relative h-[206px] touch-pan-y select-none md:h-[clamp(210px,31svh,300px)]"
    >
      <div
        ref={fulcrumRef}
        className="absolute bottom-0 left-1/2 h-[46px] w-[60px] -translate-x-1/2 md:h-[70px] md:w-[92px]"
      >
        <svg viewBox="0 0 92 70" className="h-full w-full" preserveAspectRatio="none">
          <path d="M46 5 86 70H6Z" fill="var(--tinta)" stroke="var(--tinta)" strokeWidth="10" strokeLinejoin="round" />
        </svg>
      </div>

      <div
        ref={beamRef}
        className="absolute bottom-[42px] left-1/2 -ml-[min(48.5%,620px)] h-[10px] w-[min(97%,1240px)] rounded-full bg-tinta will-change-transform md:bottom-[64px] md:h-[14px]"
      >
        {NEEDS.map((need) => (
          <div
            key={need.id}
            data-pesa={need.id}
            onClick={() => onRemove(need.id)}
            className={`pesa absolute left-0 top-0 flex h-[40px] w-[104px] origin-bottom cursor-pointer items-center justify-center pb-1 text-[13px] will-change-transform md:h-[52px] md:w-[136px] md:text-[16px] lg:h-[64px] lg:w-[168px] lg:text-[19px] lg:[@media(max-height:46rem)]:h-[48px] lg:[@media(max-height:46rem)]:text-[17px] ${
              need.side === "negocio" ? "pesa-negocio" : ""
            }`}
            style={{ visibility: "hidden" }}
          >
            {need.label}
          </div>
        ))}
      </div>
    </div>
  );
}
