import { Heart, MessageCircle, Search, Send } from "lucide-react";
import { describeAd, type AdHookId, type AdPlan } from "@/lib/ad-plan";

const tones: Record<AdHookId, string> = {
  oferta: "bg-azul text-white",
  novedad: "bg-pomelo text-tinta",
  proceso: "bg-tinta text-white",
};

function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 text-[15px] ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-[720] text-azul ring-1 ring-tinta/15">
        TN
      </span>
      <span className="leading-tight">
        <span className="block font-[640]">Tu negocio</span>
        <span className="block text-[13px] opacity-80">Publicidad</span>
      </span>
    </span>
  );
}

/** Celular de muestra. Es decorativo: lo elegido también está en los botones y en el mensaje. */
export function AdPhone({ plan }: { plan: AdPlan }) {
  const { goal, hook } = describeAd(plan);
  const headline = "titular block text-[3rem] [font-stretch:112%]";
  const action = "grid h-11 place-items-center rounded-xl text-[15px] font-[640]";

  return (
    <div
      aria-hidden="true"
      className="mx-auto h-[27rem] w-full max-w-[19rem] rounded-t-[2.75rem] border-[3px] border-b-0 border-tinta bg-tinta p-2 pb-0 lg:h-full"
    >
      <div
        key={`${plan.format}-${plan.hook}`}
        className={`aparece flex h-full flex-col overflow-hidden rounded-t-[2.1rem] ${
          plan.format === "historia" ? tones[hook.id] : "bg-white text-tinta"
        }`}
      >
        {plan.format === "historia" && (
          <>
            <span className="mx-5 mt-4 flex gap-1.5">
              <span className="h-1 flex-1 rounded-full bg-current" />
              <span className="h-1 flex-1 rounded-full bg-current opacity-35" />
              <span className="h-1 flex-1 rounded-full bg-current opacity-35" />
            </span>
            <Brand className="mx-5 mt-3" />
            <span className="my-auto px-5">
              <span className={headline}>{hook.headline}</span>
              <span className="mt-3 block text-lg leading-snug">{hook.line}</span>
            </span>
            <span className={`${action} mx-5 mb-6 bg-white text-tinta`}>{goal.action}</span>
          </>
        )}

        {plan.format === "publicacion" && (
          <>
            <Brand className="px-4 pb-3 pt-5" />
            <span className={`flex min-h-0 flex-1 flex-col justify-end px-5 pb-5 ${tones[hook.id]}`}>
              <span className={headline}>{hook.headline}</span>
              <span className="mt-2 block leading-snug">{hook.line}</span>
            </span>
            <span className="flex h-12 items-center justify-between bg-cielo-suave px-4 text-[15px] font-[640]">
              {goal.action}
              <span className="text-azul">→</span>
            </span>
            <span className="flex gap-4 px-4 pt-3">
              <Heart className="h-6 w-6" />
              <MessageCircle className="h-6 w-6" />
              <Send className="h-6 w-6" />
            </span>
            <span className="space-y-2 px-4 pb-6 pt-3">
              <span className="block h-2.5 w-4/5 rounded-full bg-tinta/14" />
              <span className="block h-2.5 w-1/2 rounded-full bg-tinta/14" />
            </span>
          </>
        )}

        {plan.format === "buscador" && (
          <span className="flex flex-1 flex-col px-4 pt-6">
            <span className="flex h-11 items-center gap-2.5 rounded-xl bg-algodon px-3.5 text-[15px] text-grafito">
              <Search className="h-4 w-4" strokeWidth={2.4} />
              lo que vendés
            </span>
            <span className="mt-4 block rounded-2xl border-2 border-pomelo p-4">
              <span className="block text-[13px] text-grafito">Patrocinado, tunegocio.com</span>
              <span className="mt-1.5 block text-xl font-[640] leading-[1.15] tracking-[-0.02em] text-azul">
                {hook.headline} | Tu negocio
              </span>
              <span className="mt-1.5 block text-[15px] leading-snug text-grafito">{hook.line}.</span>
              <span className={`${action} mt-3 bg-azul text-white`}>{goal.action}</span>
            </span>
            {[0, 1].map((row) => (
              <span key={row} className="mt-6 block space-y-2 px-2">
                <span className="block h-2.5 w-1/3 rounded-full bg-tinta/10" />
                <span className="block h-3.5 w-4/5 rounded-full bg-tinta/16" />
                <span className="block h-2.5 w-full rounded-full bg-tinta/10" />
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
}
