import {
  Backpack,
  CakeSlice,
  CalendarCheck,
  ClipboardList,
  Coffee,
  Glasses,
  Pizza,
  Shirt,
  ShoppingCart,
  Video,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/landing/whatsapp";
import { pesos } from "@/lib/format";
import { getBusinessKind, type BusinessKindId, type WebPartId } from "@/lib/web-parts";
import { Slot } from "./slot";

const looks: Record<BusinessKindId, { hero: string; circle: string; action: string; icons: readonly LucideIcon[] }> = {
  comercio: {
    hero: "bg-cielo text-tinta",
    circle: "bg-azul text-white",
    action: "bg-azul text-white",
    icons: [Shirt, Backpack, Glasses],
  },
  profesional: {
    hero: "bg-tinta text-white",
    circle: "bg-cielo text-tinta",
    action: "bg-white text-tinta",
    icons: [ClipboardList, CalendarCheck, Video],
  },
  comida: {
    hero: "bg-pomelo-suave text-tinta",
    circle: "bg-pomelo text-tinta",
    action: "bg-tinta text-white",
    icons: [Pizza, CakeSlice, Coffee],
  },
};
/** Partes que ocupan un renglón entero de la página. */
const BARS: readonly WebPartId[] = ["pagos", "turnos", "usuarios", "whatsapp"];
const tiles = ["bg-cielo text-azul-hondo", "bg-pomelo-suave text-pomelo-hondo", "bg-tinta text-white"];

type PagePreviewProps = { kind: BusinessKindId; parts: readonly WebPartId[] };

/** Página de muestra. Es decorativa: el resultado también se dice en texto. */
export function PagePreview({ kind, parts }: PagePreviewProps) {
  const has = (id: WebPartId) => parts.includes(id);
  const { site } = getBusinessKind(kind);
  const { hero, circle, action, icons } = looks[kind];
  const MainIcon = icons[0];
  // Con tantas partes a la portada le queda un renglón: el dibujo no entra.
  const isTight = has("catalogo") && BARS.filter(has).length > 2;

  return (
    <div
      aria-hidden="true"
      className="flex min-h-[27rem] w-full flex-col rounded-t-[1.25rem] border-[3px] border-b-0 border-tinta bg-white p-2.5 pb-3 text-[13px] leading-none text-tinta lg:h-full lg:min-h-0"
    >
      <div className="flex h-7 shrink-0 items-center gap-1.5 px-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="mx-auto pr-10 text-grafito">tunegocio.com</span>
      </div>

      <div className="mt-1 flex h-9 shrink-0 items-center gap-3 px-1.5">
        <span key={kind} className="aparece whitespace-nowrap text-[15px] font-[720] tracking-[-0.03em]">
          {site.name}
        </span>
        <span
          className={`flex gap-3 text-grafito transition-opacity duration-300 ${has("secciones") ? "" : "opacity-0"}`}
        >
          <span>{site.sections[0]}</span>
          <span className="max-[389px]:hidden">{site.sections[1]}</span>
          <span className="max-sm:hidden lg:max-xl:hidden">{site.sections[2]}</span>
        </span>
        <span className="ml-auto flex items-center gap-2.5">
          {has("usuarios") && <span className="cae rounded-lg bg-tinta px-2.5 py-1.5 font-[640] text-white">Ana</span>}
          {has("pagos") && <ShoppingCart className="cae h-[18px] w-[18px]" strokeWidth={2.2} />}
        </span>
      </div>

      {/* La portada ocupa lo que sobra: cada parte que se suma le pide lugar. */}
      <div
        className={`relative mt-1 min-h-[3.75rem] flex-1 overflow-hidden rounded-xl transition-colors duration-500 ${hero}`}
      >
        {!isTight && (
          <span
            key={kind}
            className={`cae absolute -right-6 top-1/2 -mt-20 grid h-40 w-40 place-items-center rounded-full max-[389px]:-right-12 sm:-mt-24 sm:h-48 sm:w-48 ${circle}`}
          >
            <MainIcon className="h-20 w-20 sm:h-24 sm:w-24" strokeWidth={1.4} />
          </span>
        )}
        <span
          className={`absolute inset-0 flex px-4 ${
            isTight ? "items-center justify-between gap-3" : "flex-col items-start justify-center gap-4"
          }`}
        >
          <span
            className={`font-[720] leading-[1.05] tracking-[-0.03em] ${
              isTight
                ? "text-lg"
                : "max-w-[10.5rem] text-[1.375rem] max-[359px]:max-w-[8rem] max-[359px]:text-lg sm:max-w-[13rem] sm:text-[1.625rem] lg:max-xl:max-w-[9.5rem] lg:max-xl:text-xl"
            }`}
          >
            {site.headline}
          </span>
          <span className={`shrink-0 rounded-lg px-3 py-2.5 font-[640] ${action}`}>{site.action}</span>
        </span>
      </div>

      <Slot isOn={has("catalogo")}>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {site.products.map((product, index) => {
            const Icon = icons[index];
            return (
              <div key={product.name} className="rounded-xl bg-algodon p-1.5">
                <div
                  className={`grid h-16 place-items-center rounded-lg lg:[@media(max-height:820px)]:h-10 ${tiles[index]} ${
                    parts.length > 4 ? "lg:h-10" : ""
                  }`}
                >
                  <Icon className="h-7 w-7" strokeWidth={1.8} />
                </div>
                <p className="flex flex-wrap justify-between gap-x-1 gap-y-1 px-0.5 pb-0.5 pt-2">
                  <span className="text-grafito max-sm:hidden lg:max-xl:hidden">{product.name}</span>
                  <span className="font-[640] tabular-nums">{pesos.format(product.price)}</span>
                </p>
              </div>
            );
          })}
        </div>
      </Slot>

      <Slot isOn={has("pagos")}>
        <div className="mt-2 flex h-11 items-center justify-between rounded-xl bg-algodon pl-3.5 pr-1.5">
          <span className="text-grafito">
            Total{" "}
            <strong className="font-[640] tabular-nums text-tinta">
              {pesos.format(site.products[0].price + site.products[1].price)}
            </strong>
          </span>
          <span className="rounded-lg bg-tinta px-3.5 py-2.5 font-[640] text-white">Pagar</span>
        </div>
      </Slot>

      <Slot isOn={has("turnos")}>
        <div className="mt-2 flex h-11 items-center gap-1.5 rounded-xl bg-algodon pl-3.5 pr-1.5">
          <span className="mr-auto text-grafito">{site.booking.label}</span>
          {site.booking.hours.map((hour, index) => (
            <span
              key={hour}
              className={`rounded-lg px-2.5 py-2.5 font-[640] tabular-nums lg:max-xl:px-2 ${index === 1 ? "bg-pomelo" : "bg-white"}`}
            >
              {hour}
            </span>
          ))}
        </div>
      </Slot>

      <Slot isOn={has("usuarios")}>
        <div className="mt-2 flex h-11 items-center gap-2.5 rounded-xl bg-algodon px-3.5">
          <span className="font-[640]">Hola, Ana.</span>
          <span className="text-grafito">{site.account}</span>
        </div>
      </Slot>

      <Slot isOn={has("whatsapp")}>
        <div className="mt-2 flex h-11 items-center justify-end gap-2.5 pr-1.5">
          <span className="text-grafito">¿Dudas? Escribinos</span>
          <span
            className={`grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white transition-transform delay-150 duration-500 ease-salto ${
              has("whatsapp") ? "scale-100" : "scale-0"
            }`}
          >
            <WhatsAppIcon className="h-5 w-5" />
          </span>
        </div>
      </Slot>
    </div>
  );
}
