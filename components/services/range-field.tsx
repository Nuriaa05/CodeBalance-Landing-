import type { CSSProperties } from "react";

type RangeFieldProps = {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
};

export function RangeField({ label, value, display, min, max, step, onChange }: RangeFieldProps) {
  return (
    <label className="block">
      <span className="flex justify-between gap-3 text-[15px]">
        {label} <strong className="font-[640] tabular-nums">{display}</strong>
      </span>
      <input
        type="range"
        className="rango mt-1"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        style={{ "--avance": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}
