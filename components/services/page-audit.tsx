"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { auditPage, type AuditCheck } from "@/lib/page-audit";

const pending = ["Título para el buscador", "Descripción", "Encabezado principal", "Dirección oficial", "Datos para buscadores"];

const typeNames: Record<string, string> = {
  Organization: "quiénes somos",
  WebSite: "el sitio",
  Service: "el servicio",
  BreadcrumbList: "la ruta",
};

/** Lee la página abierta tal como la recibe un buscador. */
function readCurrentPage(): AuditCheck[] {
  const dataTypes = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).flatMap((script) => {
    const data = JSON.parse(script.textContent ?? "{}") as { "@graph"?: { "@type": string }[] };
    return (data["@graph"] ?? []).map((item) => typeNames[item["@type"]] ?? item["@type"]);
  });

  return auditPage({
    title: document.title,
    description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? "",
    headings: Array.from(document.querySelectorAll("h1"), (heading) => heading.textContent?.trim() ?? ""),
    canonical: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? "",
    dataTypes,
  });
}

export function PageAudit() {
  const [checks, setChecks] = useState<AuditCheck[] | null>(null);

  return (
    <div className="rounded-[1.75rem] bg-white p-5 text-tinta sm:p-7">
      <ul aria-live="polite">
        {checks
          ? checks.map((check, index) => (
              <li
                key={check.id}
                className="cae flex min-h-[4.5rem] items-center gap-4 border-b border-tinta/12 py-3"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-white ${
                    check.isOk ? "bg-azul" : "bg-pomelo-hondo"
                  }`}
                >
                  {check.isOk ? (
                    <Check className="h-5 w-5" strokeWidth={3} aria-label="Bien" />
                  ) : (
                    <X className="h-5 w-5" strokeWidth={3} aria-label="Para corregir" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-[640]">{check.label}</span>
                  <span className="block break-words text-[15px] leading-snug text-grafito">{check.detail}</span>
                </span>
              </li>
            ))
          : pending.map((label) => (
              <li key={label} className="flex min-h-[4.5rem] items-center gap-4 border-b border-tinta/12 py-3">
                <span className="h-9 w-9 shrink-0 rounded-[10px] border-2 border-dashed border-tinta/25" />
                <span className="font-[640]">{label}</span>
              </li>
            ))}
      </ul>
      <Button type="button" variant="tinta" className="mt-6" onClick={() => setChecks(readCurrentPage())}>
        {checks ? "Revisar de nuevo" : "Revisar esta página"}
      </Button>
    </div>
  );
}
