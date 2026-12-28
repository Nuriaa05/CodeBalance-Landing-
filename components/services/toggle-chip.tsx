import { Check, Plus } from "lucide-react";
import type { NeedSide } from "@/lib/brief";
import { SERVICE_TONES } from "./tone";

type ToggleChipProps = { label: string; isOn: boolean; side: NeedSide; onToggle: () => void };

export function ToggleChip({ label, isOn, side, onToggle }: ToggleChipProps) {
  const Icon = isOn ? Check : Plus;

  return (
    <button
      type="button"
      aria-pressed={isOn}
      onClick={onToggle}
      className={`pesa pesa-boton inline-flex h-11 items-center gap-1.5 px-3 pb-1 text-[15px] ${
        isOn ? SERVICE_TONES[side].pesa : "pesa-clara"
      }`}
    >
      <Icon className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
      {label}
    </button>
  );
}
