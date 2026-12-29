import {
  Bookmark,
  Eye,
  Heart,
  History,
  MessageCircle,
  Repeat,
  Search,
  Send,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { describeAd, getAdReplies, type AdGoalId, type AdHookId, type AdPlan } from "@/lib/ad-plan";
import { AdArt } from "./ad-art";

const tones: Record<AdHookId, string> = {
  oferta: "bg-azul text-white",
  novedad: "bg-pomelo text-tinta",
  proceso: "bg-tinta text-white",
};
const replyIcons: Record<AdGoalId, readonly LucideIcon[]> = {
  consultas: [MessageCircle, MessageCircle, MessageCircle],
  conocer: [Eye, Bookmark, Send],
  volver: [History, Sparkles, Repeat],
};

function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 text-[15px] ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-[720] text-azul ring-1 ring-tinta/15">
        TN
      </span>
      <span className="leading-tight">
        <span className="block font-[640]">Tu negocio</span>
        <span className="block text-[13px]">Publicidad</span>
      </span>
    </span>
  );
}

/** Celular de muestra. Es decorativo: lo elegido también está en los botones y en el mensaje. */
export function AdPhone({ plan }: { plan: AdPlan }) {
  const { goal, hook } = describeAd(plan);
  // El título se mide contra el ancho del celular, que cambia con la pantalla.
  const headline = "titular block text-[clamp(1.6rem,16.5cqw,2.875rem)]";
  const action = "grid h-11 shrink-0 place-items-center rounded-xl text-[15px] font-[640] max-[359px]:text-[13px]";

  return (
    <div aria-hidden="true" className="relative mx-auto h-[27rem] w-full max-w-[31rem] lg:h-full">
      <div className="h-full w-[62%] max-w-[19rem] rounded-t-[2.75rem] border-[3px] border-b-0 border-tinta bg-tinta p-2 pb-0 [container-type:inline-size]">
        <div
          key={`${plan.format}-${plan.hook}`}
          className={`aparece flex h-full flex-col overflow-hidden rounded-t-[2.1rem] ${
            plan.format === "historia" ? tones[hook.id] : "bg-white text-tinta"
          }`}
        >
          {plan.format === "historia" && (
            <>
              <span className="mx-5 mt-4 flex shrink-0 gap-1.5">
                <span className="h-1 flex-1 rounded-full bg-current" />
                <span className="h-1 flex-1 rounded-full bg-current opacity-35" />
                <span className="h-1 flex-1 rounded-full bg-current opacity-35" />
              </span>
              <Brand className="mx-4 mt-3 shrink-0 sm:mx-5" />
              <AdArt hook={hook.id} className="min-h-0 w-full flex-1 px-3 py-2" />
              <span className="px-4 sm:px-5">
                <span className={headline}>{hook.headline}</span>
                <span className="mt-2 block leading-snug">{hook.line}</span>
              </span>
              <span className={`${action} mx-4 mb-6 mt-4 bg-white text-tinta sm:mx-5`}>{goal.action}</span>
            </>
          )}

          {plan.format === "publicacion" && (
            <>
              <Brand className="shrink-0 px-4 pb-3 pt-5" />
              <span className={`flex min-h-0 flex-1 flex-col px-4 pb-4 ${tones[hook.id]}`}>
                <AdArt hook={hook.id} className="min-h-0 w-full flex-1 py-3" />
                <span className={headline}>{hook.headline}</span>
              </span>
              <span className="flex h-11 shrink-0 items-center gap-2 bg-cielo-suave px-4 text-[15px] font-[640]">
                {goal.action}
                <span className="text-azul">→</span>
              </span>
              <span className="flex shrink-0 gap-4 px-4 pt-3">
                <Heart className="h-6 w-6" />
                <MessageCircle className="h-6 w-6" />
                <Send className="h-6 w-6" />
              </span>
              <span className="block shrink-0 px-4 pb-5 pt-2 text-[15px] leading-snug">
                <strong className="font-[640]">Tu negocio</strong> {hook.line}.
              </span>
            </>
          )}

          {plan.format === "buscador" && (
            <span className="flex flex-1 flex-col px-3 pt-6 sm:px-4">
              <span className="flex h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-algodon px-3 text-[15px] text-grafito">
                <Search className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                lo que vendés
              </span>
              <span className="mt-4 block shrink-0 rounded-2xl border-[3px] border-pomelo p-3 sm:p-4">
                <span className={`mb-3 block rounded-lg ${tones[hook.id]}`}>
                  <AdArt hook={hook.id} className="mx-auto h-24 w-full py-2 lg:h-28" />
                </span>
                <span className="block text-[13px] text-grafito">Patrocinado</span>
                <span className="mt-1 block text-xl font-[640] leading-[1.1] tracking-[-0.02em] text-azul">
                  {hook.headline} | Tu negocio
                </span>
                <span className="mt-1.5 block text-[15px] leading-snug text-grafito">{hook.line}.</span>
                <span className={`${action} mt-3 bg-azul text-white`}>{goal.action}</span>
              </span>
              <span className="mt-6 block space-y-2 px-2">
                <span className="block h-2.5 w-1/3 rounded-full bg-tinta/10" />
                <span className="block h-3.5 w-4/5 rounded-full bg-tinta/16" />
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Lo que se busca con el anuncio, que es también lo que se mide. */}
      <ul
        key={`${plan.goal}-${plan.hook}`}
        className="absolute bottom-[24%] right-0 flex w-[46%] flex-col gap-2.5 sm:w-[44%]"
      >
        {getAdReplies(plan).map((reply, index) => {
          const Icon = replyIcons[goal.id][index];
          return (
            <li
              key={reply}
              className={`pesa pesa-clara cae flex items-center gap-2 p-2 pb-3 pr-3 text-[15px] leading-tight text-tinta max-[359px]:text-[13px] sm:gap-2.5 ${
                index === 1 ? "translate-x-2" : ""
              }`}
              style={{ animationDelay: `${500 + index * 420}ms` }}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-azul text-white">
                <Icon className="h-4 w-4" strokeWidth={2.4} />
              </span>
              {reply}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
