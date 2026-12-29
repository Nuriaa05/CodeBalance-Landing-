import assert from "node:assert/strict";
import { test } from "node:test";
import { BUSINESS_KINDS, WEB_PAGE_TYPES, createWebMessage, recommendWebPage } from "./web-parts.ts";

test("recommends the simplest page that covers what was picked", () => {
  assert.equal(recommendWebPage([]).id, "landing");
  assert.equal(recommendWebPage(["whatsapp"]).id, "landing");
  assert.equal(recommendWebPage(["secciones", "whatsapp"]).id, "multipage");
  assert.equal(recommendWebPage(["catalogo"]).id, "multipage");
  assert.equal(recommendWebPage(["catalogo", "pagos"]).id, "tienda");
});

test("custom features win over a store", () => {
  assert.equal(recommendWebPage(["pagos", "turnos"]).id, "medida");
  assert.equal(recommendWebPage(["usuarios"]).id, "medida");
});

test("every page type can be recommended", () => {
  const reachable = new Set([[], ["secciones"], ["pagos"], ["turnos"]].map((parts) => recommendWebPage(parts).id));
  assert.equal(reachable.size, WEB_PAGE_TYPES.length);
});

test("the kind of business is mentioned only when it was picked", () => {
  assert.doesNotMatch(createWebMessage(["pagos"]), /Tengo/);
  for (const { id, phrase } of BUSINESS_KINDS) {
    assert.match(createWebMessage(["pagos"], id), new RegExp(`CodeBalance\\. Tengo ${phrase}\\. Quiero una tienda`));
  }
});

test("message reads naturally whatever the order of the picks", () => {
  assert.equal(
    createWebMessage(["whatsapp", "pagos", "catalogo"]),
    "Hola, vengo de la web de CodeBalance. Quiero una tienda online con un catálogo, cobro online y botón de WhatsApp. ¿Me pasan un presupuesto?"
  );
  assert.equal(
    createWebMessage([]),
    "Hola, vengo de la web de CodeBalance. Quiero una landing page. ¿Me pasan un presupuesto?"
  );
});
