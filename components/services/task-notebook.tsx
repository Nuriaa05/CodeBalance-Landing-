import { Minus, Plus } from "lucide-react";
import {
  MANUAL_TASKS,
  MAX_MINUTES,
  MINUTES_STEP,
  formatMinutes,
  getDailyMinutes,
  type ManualMinutes,
  type ManualTaskId,
} from "@/lib/manual-tasks";
import { Slot } from "./slot";

const HOLES = 9;
const stepButton =
  "grid h-11 w-9 place-items-center sm:w-11 rounded-lg text-azul transition-colors duration-200 hover:bg-cielo-suave disabled:text-tinta/25 disabled:hover:bg-transparent";

type TaskNotebookProps = { minutes: ManualMinutes; onChange: (id: ManualTaskId, delta: number) => void };

/** Cuaderno del día: cada tarea hecha a mano ocupa un renglón con su tiempo. */
export function TaskNotebook({ minutes, onChange }: TaskNotebookProps) {
  return (
    <div
      role="group"
      aria-label="Cuánto te lleva cada tarea por día"
      className="relative w-full rounded-t-[1.25rem] border-[3px] border-b-0 border-tinta bg-white"
    >
      <div className="flex justify-between px-5 pt-3" aria-hidden="true">
        {Array.from({ length: HOLES }, (_, index) => (
          <span key={index} className="h-3 w-3 rounded-full border-[2.5px] border-tinta bg-cielo" />
        ))}
      </div>
      {/* Margen rojo de la hoja. */}
      <span className="absolute bottom-0 left-7 top-8 sm:left-9 w-0.5 bg-pomelo/70" aria-hidden="true" />

      <p className="flex h-11 items-center border-b border-azul/25 pl-10 sm:pl-12 pr-4 text-[15px] text-grafito">
        Hoy, a mano
      </p>
      <ul>
        {MANUAL_TASKS.map((task) => {
          const value = minutes[task.id] ?? 0;
          return (
            <li key={task.id}>
              <Slot isOn={value > 0}>
                <div className="flex h-12 items-center border-b border-azul/25 pl-10 sm:pl-12 pr-1.5">
                  <span className="min-w-0 flex-1 text-[15px] font-[640] leading-tight tracking-[-0.01em] max-[359px]:text-[13px] sm:text-base">{task.label}</span>
                  <button
                    type="button"
                    aria-label={`${task.label}: ${MINUTES_STEP} minutos menos`}
                    disabled={value <= MINUTES_STEP}
                    onClick={() => onChange(task.id, -MINUTES_STEP)}
                    className={stepButton}
                  >
                    <Minus className="h-4 w-4" strokeWidth={2.8} aria-hidden="true" />
                  </button>
                  <span className="w-[4.6rem] shrink-0 text-center text-[15px] max-[359px]:w-[4rem] max-[359px]:text-[13px] tabular-nums">{formatMinutes(value)}</span>
                  <button
                    type="button"
                    aria-label={`${task.label}: ${MINUTES_STEP} minutos más`}
                    disabled={value >= MAX_MINUTES}
                    onClick={() => onChange(task.id, MINUTES_STEP)}
                    className={stepButton}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.8} aria-hidden="true" />
                  </button>
                </div>
              </Slot>
            </li>
          );
        })}
      </ul>
      <p className="flex h-14 items-center justify-between pl-10 sm:pl-12 pr-4">
        <span className="font-[640]">Por día</span>
        <strong className="text-2xl font-[720] tracking-[-0.03em] tabular-nums">
          {formatMinutes(getDailyMinutes(minutes))}
        </strong>
      </p>
    </div>
  );
}
