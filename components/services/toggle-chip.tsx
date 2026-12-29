import { Check, Plus } from "lucide-react";
import type { ServiceId } from "@/lib/services";
import { SERVICE_TONES } from "./tone";

type ToggleChipProps = { label: string; isOn: boolean; serviceId: ServiceId; onToggle: () => void };

export function ToggleChip({ label, isOn, serviceId, onToggle }: ToggleChipProps) {
  const Icon = isOn ? Check : Plus;

  return (
    <button
      type="button"
      aria-pressed={isOn}
      onClick={onToggle}
      className={`pesa pesa-boton inline-flex h-11 items-center gap-1.5 px-2.5 pb-1 text-[15px] sm:px-3 ${
        isOn ? SERVICE_TONES[serviceId].chip : "pesa-clara"
      }`}
    >
      <Icon className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
      {label}
    </button>
  );
}
