"use client";

import { useState } from "react";
import { NotebookPen, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  WORKDAYS,
  changeMinutes,
  createSystemMessage,
  getMonthlyHours,
  recommendSystem,
  toggleTask,
  type ManualMinutes,
} from "@/lib/manual-tasks";
import { SERVICES } from "@/lib/services";
import type { ServiceBuilderProps } from "./service-builder";
import { ServiceContact } from "./service-contact";
import { ServiceHero } from "./service-hero";
import { ServiceOptions } from "./service-options";
import { TaskNotebook } from "./task-notebook";

const service = SERVICES.sistemas;

export function SystemsBuilder({ example, details }: ServiceBuilderProps) {
  const [minutes, setMinutes] = useState<ManualMinutes>({ ventas: 30, stock: 30 });
  const [isAutomated, setIsAutomated] = useState(false);
  const recommended = recommendSystem(minutes);
  // Sin tareas marcadas no hay nada para pasar.
  const isDone = isAutomated && recommended !== null;
  const message = createSystemMessage(minutes);
  const result = recommended
    ? {
        title: `Son ${getMonthlyHours(minutes)} horas por mes hechas a mano.`,
        detail: `Contando ${WORKDAYS} días de trabajo. Te conviene ${recommended.phrase}: ${recommended.reason.charAt(0).toLowerCase()}${recommended.reason.slice(1)}`,
      }
    : {
        title: "¿Nada a mano? Entonces vas bien.",
        detail: "Si te acordás de algo que se repite todos los días, marcalo en el cuaderno.",
      };

  return (
    <>
      <ServiceHero
        service={service}
        titleLines={["Soltá el cuaderno:", "que lo haga", "un sistema."]}
        intro="Sistemas de gestión, automatización y bases de datos a medida. Marcá en el cuaderno lo que hacés a mano y mirá qué pasa al soltarlo."
        controls={
          <Button type="button" variant="clara" disabled={!recommended} onClick={() => setIsAutomated((prev) => !prev)}>
            {isDone ? <NotebookPen className="h-5 w-5" aria-hidden="true" /> : <Wand2 className="h-5 w-5" aria-hidden="true" />}
            {isDone ? "Volver al cuaderno" : "Pasarlo al sistema"}
          </Button>
        }
        stage={
          <TaskNotebook
            minutes={minutes}
            isAutomated={isDone}
            onToggle={(id) => setMinutes((prev) => toggleTask(prev, id))}
            onChange={(id, delta) => setMinutes((prev) => changeMinutes(prev, id, delta))}
          />
        }
        result={result}
        message={message}
        compareLabel="Comparar opciones"
      />
      {example}
      <ServiceOptions
        service={service}
        title="Tres formas de sacarte trabajo."
        recommendedId={recommended?.id}
      />
      {details}
      <ServiceContact service={service} title="¿Qué soltamos primero?" message={message} />
    </>
  );
}
