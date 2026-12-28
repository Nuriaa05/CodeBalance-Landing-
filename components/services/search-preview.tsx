import { Search } from "lucide-react";
import type { SearchFixId, SearchResult } from "@/lib/search-result";
import { Slot } from "./slot";

const pages = ["Trabajos", "Precios", "Preguntas", "Contacto"];

type SearchPreviewProps = { result: SearchResult; fixes: readonly SearchFixId[] };

/** Buscador de muestra. Es decorativo: lo que cambia también se elige y se lee en texto. */
export function SearchPreview({ result, fixes }: SearchPreviewProps) {
  const has = (id: SearchFixId) => fixes.includes(id);

  return (
    <div
      aria-hidden="true"
      className="w-full rounded-t-[1.25rem] border-[3px] border-b-0 border-tinta bg-white p-3 pb-5 text-tinta"
    >
      <p className="flex h-12 items-center gap-2.5 rounded-xl bg-algodon px-3.5 text-[15px]">
        <Search className="h-4 w-4 shrink-0 text-grafito" strokeWidth={2.4} />
        <span className="truncate">{result.query}</span>
      </p>

      <div className="mt-3 rounded-2xl border-2 border-pomelo p-4">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p key={`direccion-${has("direccion")}`} className="aparece truncate text-sm text-grafito">
              {result.address}
            </p>
            <p
              key={`titulo-${has("titulo")}`}
              className="aparece mt-1.5 line-clamp-2 break-words text-xl font-[640] leading-[1.15] tracking-[-0.02em] text-azul"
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
          className="aparece mt-2 line-clamp-3 break-words text-[15px] leading-snug text-grafito"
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

      {[0, 1].map((row) => (
        <div key={row} className="mt-5 space-y-2 px-4">
          <span className="block h-2.5 w-1/3 rounded-full bg-tinta/10" />
          <span className="block h-3.5 w-3/5 rounded-full bg-tinta/16" />
          <span className={`block h-2.5 w-11/12 rounded-full bg-tinta/10 ${row === 1 ? "hidden" : ""}`} />
        </div>
      ))}
    </div>
  );
}
