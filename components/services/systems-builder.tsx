"use client";

import { useState, type ReactNode } from "react";
import {
  MANUAL_TASKS,
  WORKDAYS,
  changeMinutes,
  createSystemMessage,
  getMonthlyHours,
  recommendSystem,
  toggleTask,
  type ManualMinutes,
} from "@/lib/manual-tasks";
import { SERVICES } from "@/lib/services";
import { ServiceContact } from "./service-contact";
import { ServiceHero } from "./service-hero";
import { ServiceOptions } from "./service-options";
import { TaskNotebook } from "./task-notebook";
import { ToggleChip } from "./toggle-chip";

const service = SERVICES.sistemas;

export function SystemsBuilder({ children }: { children: ReactNode }) {
  const [minutes, setMinutes] = useState<ManualMinutes>({ ventas: 30, stock: 30 });
  const recommended = recommendSystem(minutes);
  const message = createSystemMessage(minutes);
  const result = recommended
    ? {
        title: `Son ${getMonthlyHours(minutes)} horas por mes hechas a mano.`,
        detail: `Contando ${WORKDAYS} días de trabajo. Te conviene ${recommended.phrase}: ${recommended.reason.charAt(0).toLowerCase()}${recommended.reason.slice(1)}`,
      }
    : {
        title: "¿Nada a mano? Entonces vas bien.",
        detail: "Si te acordás de algo que se repite todos los días, marcalo arriba.",
      };

  return (
    <>
      <ServiceHero
        service={service}
        titleLines={["Soltá el cuaderno:", "que lo haga", "un sistema."]}
        intro="Sistemas de gestión, automatización y bases de datos a medida. Marcá lo que hoy hacés a mano, ajustá cuánto te lleva y mirá cuánto suma."
        controls={
          <div role="group" aria-label="Qué hacés hoy a mano" className="flex flex-wrap gap-2">
            {MANUAL_TASKS.map((task) => (
              <ToggleChip
                key={task.id}
                label={task.label}
                side={service.side}
                isOn={Boolean(minutes[task.id])}
                onToggle={() => setMinutes((prev) => toggleTask(prev, task.id))}
              />
            ))}
          </div>
        }
        stage={
          <TaskNotebook
            minutes={minutes}
            onChange={(id, delta) => setMinutes((prev) => changeMinutes(prev, id, delta))}
          />
        }
        result={result}
        message={message}
        compareLabel="Comparar opciones"
      />
      <ServiceOptions
        service={service}
        title="Tres formas de sacarte trabajo, y cuándo va cada una."
        recommendedId={recommended?.id}
      />
      {children}
      <ServiceContact service={service} title="¿Qué soltamos primero?" message={message} />
    </>
  );
}
