import { Search } from "lucide-react";
import type { SearchFixId, SearchResult } from "@/lib/search-result";
import { Slot } from "./slot";

const pages = ["Trabajos", "Precios", "Preguntas", "Contacto"];
const views = [
  { isBefore: true, label: "Antes" },
  { isBefore: false, label: "Después" },
];

type SearchPreviewProps = {
  result: SearchResult;
  others: readonly Omit<SearchResult, "query">[];
  /** Arreglos que se ven aplicados. En el antes, ninguno. */
  fixes: readonly SearchFixId[];
  isBefore: boolean;
  onViewChange: (isBefore: boolean) => void;
};

/**
 * Buscador de muestra. Tiene alto fijo para que los arreglos no muevan la página:
 * lo que no entra sigue por debajo del piso.
 */
export function SearchPreview({ result, others, fixes, isBefore, onViewChange }: SearchPreviewProps) {
  const has = (id: SearchFixId) => fixes.includes(id);

  return (
    <div className="flex h-[27rem] w-full flex-col text-tinta lg:h-full">
      <div role="group" aria-label="Comparar el resultado" className="flex gap-1.5 pl-5">
        {views.map((view) => (
          <button
            key={view.label}
            type="button"
            aria-pressed={view.isBefore === isBefore}
            onClick={() => onViewChange(view.isBefore)}
            className={`h-11 rounded-t-xl border-[3px] border-b-0 border-tinta px-4 text-[15px] font-[640] transition-colors duration-200 ${
              view.isBefore === isBefore ? "bg-tinta text-white" : "bg-white hover:bg-cielo-suave"
            }`}
          >
            {view.label}
          </button>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="min-h-0 flex-1 overflow-hidden rounded-t-[1.25rem] border-[3px] border-b-0 border-tinta bg-white p-3"
      >
        <p className="flex h-12 items-center gap-2.5 rounded-xl bg-algodon px-3.5 text-[15px]">
          <Search className="h-4 w-4 shrink-0 text-grafito" strokeWidth={2.4} />
          <span className="truncate">{result.query}</span>
        </p>

        <div className="relative mt-5 rounded-2xl border-[3px] border-pomelo p-4 pt-5">
          <span className="absolute -top-3.5 left-3.5 rounded-lg bg-pomelo px-2.5 py-1 text-[13px] font-[640] leading-tight">
            Tu negocio
          </span>
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p key={result.address} className={`truncate text-sm text-grafito ${has("direccion") ? "resalta" : ""}`}>
                {result.address}
              </p>
              <p
                key={`titulo-${has("titulo")}`}
                className={`mt-1.5 line-clamp-2 break-words text-xl font-[640] leading-[1.15] tracking-[-0.02em] text-azul ${
                  has("titulo") ? "resalta" : ""
                }`}
              >
                {result.title}
              </p>
            </div>
            {has("foto") && (
              <span className="cae relative h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-cielo">
                <span className="absolute right-3 top-3 h-4 w-4 rounded-full bg-pomelo" />
                <span className="absolute -bottom-6 -left-2 h-14 w-14 rotate-45 rounded-lg bg-azul" />
                <span className="absolute -bottom-8 left-8 h-14 w-14 rotate-45 rounded-lg bg-tinta" />
              </span>
            )}
          </div>
          <p
            key={`descripcion-${has("descripcion")}`}
            className={`mt-2 line-clamp-3 break-words text-[15px] leading-snug text-grafito ${
              has("descripcion") ? "resalta" : ""
            }`}
          >
            {result.description}
          </p>
          <Slot isOn={has("paginas")}>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-tinta/12 pt-3 text-[15px] font-[640] text-azul">
              {pages.map((page) => (
                <span key={page}>{page}</span>
              ))}
            </p>
          </Slot>
        </div>

        {others.map((other) => (
          <div key={other.address} className="mt-4 px-4 text-grafito">
            <p className="text-[13px]">{other.address}</p>
            <p className="mt-0.5 truncate text-lg font-[560] leading-tight tracking-[-0.02em]">{other.title}</p>
            <p className="mt-0.5 truncate text-sm">{other.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
