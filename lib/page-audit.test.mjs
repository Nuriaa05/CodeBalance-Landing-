import assert from "node:assert/strict";
import { test } from "node:test";
import { auditPage } from "./page-audit.ts";

const good = {
  title: "Un título que entra",
  description: "Una descripción que entra completa.",
  headings: ["Encabezado"],
  canonical: "https://ejemplo.test/pagina",
  dataTypes: ["Service"],
};
const failed = (facts) => auditPage(facts).filter((check) => !check.isOk).map((check) => check.id);

test("a complete page passes every check", () => {
  assert.deepEqual(failed(good), []);
});

test("each problem fails its own check", () => {
  assert.deepEqual(failed({ ...good, title: "a".repeat(80) }), ["titulo"]);
  assert.deepEqual(failed({ ...good, description: "" }), ["descripcion"]);
  assert.deepEqual(failed({ ...good, headings: ["Uno", "Dos"] }), ["encabezado"]);
  assert.deepEqual(failed({ ...good, canonical: "", dataTypes: [] }), ["direccion", "datos"]);
});
