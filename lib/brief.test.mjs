import assert from "node:assert/strict";
import { test } from "node:test";
import {
  INTRO_NEEDS,
  NEEDS,
  createBriefMessage,
  describeNeeds,
  getBalanceState,
  joinList,
} from "./brief.ts";

test("each side of the scale offers the same number of needs, so it can always be balanced", () => {
  const code = NEEDS.filter((need) => need.side === "codigo");
  const business = NEEDS.filter((need) => need.side === "negocio");
  assert.equal(code.length, business.length);
});

test("balance state depends on how many needs sit on each side", () => {
  assert.equal(getBalanceState([]), "vacia");
  assert.equal(getBalanceState(["web"]), "codigo");
  assert.equal(getBalanceState(["marketing", "seo", "web"]), "negocio");
  assert.equal(getBalanceState(["web", "finanzas"]), "equilibrio");
});

test("the intro ends in balance", () => {
  assert.equal(getBalanceState(INTRO_NEEDS), "equilibrio");
});

test("joinList follows Spanish punctuation", () => {
  assert.equal(joinList([]), "");
  assert.equal(joinList(["a"]), "a");
  assert.equal(joinList(["a", "b"]), "a y b");
  assert.equal(joinList(["a", "b", "c"]), "a, b y c");
});

test("the WhatsApp message includes everything the visitor chose", () => {
  assert.equal(
    createBriefMessage({
      name: "  Ana ",
      business: "un comercio",
      needs: ["tienda", "marketing"],
      timing: "este mes",
    }),
    "Hola, soy Ana. Tengo un comercio y necesito una tienda online y marketing. Me gustaría empezar este mes."
  );
});

test("the message still reads well with nothing filled in", () => {
  assert.equal(describeNeeds([]), "ayuda para definir qué me conviene");
  assert.equal(
    createBriefMessage({ needs: [] }),
    "Hola, vengo de la web de CodeBalance. Necesito ayuda para definir qué me conviene. ¿Me pasan un presupuesto?"
  );
});
