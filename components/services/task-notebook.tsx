import { Gochi_Hand } from "next/font/google";
import { Check, Minus, Plus } from "lucide-react";
import {
  MANUAL_TASKS,
  MAX_MINUTES,
  MINUTES_STEP,
  formatMinutes,
  getDailyMinutes,
  type ManualMinutes,
  type ManualTaskId,
} from "@/lib/manual-tasks";

// Letra de Huerta Tipográfica, también argentina. Se carga solo en esta página.
const handwriting = Gochi_Hand({ subsets: ["latin"], weight: "400", display: "swap" });

const RINGS = 9;
const sheet = "rounded-t-[1.25rem] border-[3px] border-b-0 border-tinta";
const stepButton =
  "grid h-11 w-9 place-items-center rounded-lg text-azul transition-colors duration-200 hover:bg-cielo-suave disabled:text-tinta/25 disabled:hover:bg-transparent sm:w-11";

type TaskNotebookProps = {
  minutes: ManualMinutes;
  /** Pasado al sistema: las tareas se tachan y se ve qué pasa con cada una. */
  isAutomated: boolean;
  onToggle: (id: ManualTaskId) => void;
  onChange: (id: ManualTaskId, delta: number) => void;
};

/** Cuaderno del día: se marca lo que se hace a mano y cuánto lleva. */
export function TaskNotebook({ minutes, isAutomated, onToggle, onChange }: TaskNotebookProps) {
  const picked = MANUAL_TASKS.filter((task) => minutes[task.id]);

  return (
    <div className="relative w-full pt-3 text-tinta">
      <span aria-hidden="true" className={`absolute -right-2 bottom-0 left-3 top-5 bg-cielo ${sheet}`} />
      <div role="group" aria-label="Qué hacés hoy a mano y cuánto te lleva por día" className={`relative bg-white ${sheet}`}>
        <div className="-mt-3 flex justify-between px-6" aria-hidden="true">
          {Array.from({ length: RINGS }, (_, index) => (
            <span key={index} className="h-7 w-2 rounded-full bg-tinta" />
          ))}
        </div>
        {/* Margen rojo de la hoja. */}
        <span className="absolute bottom-0 left-10 top-6 w-0.5 bg-pomelo/70 sm:left-12" aria-hidden="true" />

        <p className={`flex h-10 items-center border-b border-azul/25 pl-13 text-xl [word-spacing:0.12em] sm:pl-15 ${handwriting.className}`}>
          {isAutomated ? "Con un sistema" : "Lo hago a mano"}
        </p>

        <ul>
          {MANUAL_TASKS.map((task) => {
            const value = minutes[task.id] ?? 0;
            const isOn = value > 0;
            const delay = { transitionDelay: isAutomated ? `${picked.indexOf(task) * 130}ms` : "0ms" };

            return (
              <li key={task.id} className="flex h-12 items-center border-b border-azul/25 pr-1.5">
                <button
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => onToggle(task.id)}
                  className="group flex h-full min-w-0 flex-1 items-center text-left"
                >
                  <span className="grid w-10 shrink-0 place-items-center sm:w-12">
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full border-2 transition-colors duration-200 ${
                        isOn ? "border-azul bg-azul text-white" : "border-tinta/45 group-hover:border-azul"
                      }`}
                    >
                      {isOn && <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden="true" />}
                    </span>
                  </span>
                  <span
                    className={`relative ml-3 text-[1.1875rem] leading-[0.95] [word-spacing:0.12em] max-[374px]:ml-2 max-[374px]:text-[17px] max-[359px]:text-[15px] sm:text-[1.3125rem] lg:max-xl:text-[1.1875rem] ${handwriting.className} ${
                      isOn ? "" : "text-grafito"
                    } ${isAutomated ? "whitespace-nowrap" : ""}`}
                  >
                    {task.label}
                    <span
                      aria-hidden="true"
                      style={delay}
                      className={`absolute -inset-x-1 top-1/2 h-[3px] origin-left -rotate-2 rounded-full bg-pomelo transition-transform duration-500 ease-suave ${
                        isOn && isAutomated ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </span>
                </button>

                {isOn && isAutomated && (
                  <span
                    className="aparece max-w-[9.5rem] pl-3 pr-2.5 text-right text-[15px] font-[640] leading-tight text-azul max-[359px]:max-w-[5.75rem] max-[359px]:pl-1 max-[359px]:pr-1.5 max-[359px]:text-[13px] sm:max-w-none lg:max-xl:max-w-[9.5rem]"
                    style={{ animationDelay: `${250 + picked.indexOf(task) * 130}ms` }}
                  >
                    {task.solution}
                  </span>
                )}
                {isOn && !isAutomated && (
                  <span className="flex shrink-0 items-center">
                    <button
                      type="button"
                      aria-label={`${task.label}: ${MINUTES_STEP} minutos menos`}
                      disabled={value <= MINUTES_STEP}
                      onClick={() => onChange(task.id, -MINUTES_STEP)}
                      className={stepButton}
                    >
                      <Minus className="h-4 w-4" strokeWidth={2.8} aria-hidden="true" />
                    </button>
                    <span className="w-[4.6rem] text-center text-[15px] tabular-nums max-[359px]:w-[3.6rem] max-[359px]:text-[13px]">
                      {formatMinutes(value)}
                    </span>
                    <button
                      type="button"
                      aria-label={`${task.label}: ${MINUTES_STEP} minutos más`}
                      disabled={value >= MAX_MINUTES}
                      onClick={() => onChange(task.id, MINUTES_STEP)}
                      className={stepButton}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.8} aria-hidden="true" />
                    </button>
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <p className="flex h-15 items-center justify-between gap-4 pl-13 pr-4 sm:pl-15">
          {isAutomated ? (
            <span className="text-[15px] leading-tight text-grafito">
              Cuánto tiempo recuperás lo vemos en el diagnóstico.
            </span>
          ) : (
            <>
              <span className="font-[640]">Por día</span>
              <strong className="text-2xl font-[720] tracking-[-0.03em] tabular-nums">
                {formatMinutes(getDailyMinutes(minutes))}
              </strong>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
