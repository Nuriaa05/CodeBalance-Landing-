"use client";

import { useState } from "react";
import {
  AD_FORMATS,
  AD_GOALS,
  AD_HOOKS,
  createMarketingMessage,
  describeAd,
  recommendMarketing,
  type AdPlan,
} from "@/lib/ad-plan";
import { SERVICES } from "@/lib/services";
import { AdPhone } from "./ad-phone";
import { ChoiceRow } from "./choice-row";
import type { ServiceBuilderProps } from "./service-builder";
import { ServiceContact } from "./service-contact";
import { ServiceHero } from "./service-hero";
import { ServiceOptions } from "./service-options";

const service = SERVICES.marketing;

export function MarketingBuilder({ example, details }: ServiceBuilderProps) {
  const [plan, setPlan] = useState<AdPlan>({ goal: "consultas", hook: "oferta", format: "historia" });
  const { goal } = describeAd(plan);
  const message = createMarketingMessage(plan);

  return (
    <>
      <ServiceHero
        service={service}
        titleLines={["Marketing digital", "para que te vean", "y te elijan."]}
        intro="Publicidad y posicionamiento de marca. Elegí qué buscás, qué mostrás y dónde sale."
        controls={
          <div className="space-y-3">
            <ChoiceRow
              legend="Busco"
              name="objetivo"
              options={AD_GOALS}
              value={plan.goal}
              serviceId={service.id}
              onChange={(value) => setPlan((prev) => ({ ...prev, goal: value }))}
            />
            <ChoiceRow
              legend="Muestro"
              name="mensaje"
              options={AD_HOOKS}
              value={plan.hook}
              serviceId={service.id}
              onChange={(value) => setPlan((prev) => ({ ...prev, hook: value }))}
            />
            <ChoiceRow
              legend="Formato"
              name="formato"
              options={AD_FORMATS}
              value={plan.format}
              serviceId={service.id}
              onChange={(value) => setPlan((prev) => ({ ...prev, format: value }))}
            />
          </div>
        }
        stage={<AdPhone plan={plan} />}
        result={{ title: goal.metric, detail: goal.detail }}
        message={message}
        compareLabel="Comparar opciones"
      />
      {example}
      <ServiceOptions
        service={service}
        title="Vender ahora o que te recuerden."
        recommendedId={recommendMarketing(plan).id}
      />
      {details}
      <ServiceContact service={service} title="¿Armamos tu campaña?" message={message} />
    </>
  );
}
