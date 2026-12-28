import type { NeedSide } from "@/lib/brief";
import { SERVICE_TONES } from "./tone";

type ChoiceRowProps<Id extends string> = {
  legend: string;
  name: string;
  options: readonly { id: Id; label: string }[];
  value: Id;
  side: NeedSide;
  onChange: (id: Id) => void;
};

/** Elegir una sola: radios de verdad, con forma de pesa. */
export function ChoiceRow<Id extends string>({ legend, name, options, value, side, onChange }: ChoiceRowProps<Id>) {
  return (
    <fieldset className="grid gap-x-4 gap-y-1.5 sm:grid-cols-[6rem_1fr] sm:items-center">
      <legend className="float-left text-[15px] sm:contents">
        <span>{legend}</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.id} className="relative">
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={option.id === value}
              onChange={() => onChange(option.id)}
              className="peer sr-only"
            />
            <span
              className={`pesa pesa-boton inline-flex h-11 cursor-pointer items-center px-3 pb-1 text-[15px] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-azul ${
                option.id === value ? SERVICE_TONES[side].pesa : "pesa-clara"
              }`}
            >
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
