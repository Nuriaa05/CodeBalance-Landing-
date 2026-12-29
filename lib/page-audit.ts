/** Lo que un buscador lee de una página antes de mostrarla. */
export type PageFacts = {
  title: string;
  description: string;
  headings: readonly string[];
  canonical: string;
  dataTypes: readonly string[];
};

export type AuditCheck = { id: string; label: string; isOk: boolean; detail: string };

/** A partir de estos largos los buscadores suelen cortar el texto. */
const MAX_TITLE = 65;
const MAX_DESCRIPTION = 160;

export function auditPage({ title, description, headings, canonical, dataTypes }: PageFacts): AuditCheck[] {
  return [
    {
      id: "titulo",
      label: "Título para el buscador",
      isOk: title.length > 0 && title.length <= MAX_TITLE,
      detail: title ? `${title.length} caracteres: “${title}”` : "No tiene",
    },
    {
      id: "descripcion",
      label: "Descripción",
      isOk: description.length > 0 && description.length <= MAX_DESCRIPTION,
      detail: description ? `${description.length} caracteres, entra completa si es de ${MAX_DESCRIPTION} o menos` : "No tiene",
    },
    {
      id: "encabezado",
      label: "Un solo encabezado principal",
      isOk: headings.length === 1,
      detail: headings.length === 1 ? `“${headings[0]}”` : `Tiene ${headings.length}`,
    },
    {
      id: "direccion",
      label: "Dirección oficial declarada",
      isOk: canonical.length > 0,
      detail: canonical || "No tiene",
    },
    {
      id: "datos",
      label: "Datos para buscadores",
      isOk: dataTypes.length > 0,
      detail: dataTypes.length > 0 ? dataTypes.join(", ") : "No tiene",
    },
  ];
}
