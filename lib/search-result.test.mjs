import assert from "node:assert/strict";
import { test } from "node:test";
import { SEO_TYPES, buildOtherResults, buildSearchResult, createSeoMessage, recommendSeo, slugify } from "./search-result.ts";

const subject = { offer: "  tortas   de cumpleaños ", city: "Corrientes" };

test("each fix changes only its own part of the result", () => {
  const before = buildSearchResult(subject, []);
  const after = buildSearchResult(subject, ["titulo"]);
  assert.equal(before.title, "Inicio");
  assert.equal(after.title, "Tortas de cumpleaños en Corrientes | Tu negocio");
  assert.equal(after.description, before.description);
  assert.equal(after.address, before.address);
});

test("the other results follow the same search", () => {
  for (const { title } of buildOtherResults(subject)) assert.match(title, /^Tortas de cumpleaños/);
});

test("addresses drop accents and symbols", () => {
  assert.equal(slugify("Tortas de cumpleaños ¡ya!"), "tortas-de-cumpleanos-ya");
  assert.equal(buildSearchResult({ offer: "???", city: "" }, ["direccion"]).address, "tunegocio.com");
});

test("the example never reaches the message", () => {
  const empty = { offer: " ", city: "" };
  assert.match(buildSearchResult(empty, []).query, /muebles a medida en resistencia/);
  assert.equal(
    createSeoMessage(empty, []),
    "Hola, vengo de la web de CodeBalance. Quiero que me encuentren en Google. ¿Me pasan un presupuesto?"
  );
  assert.equal(
    createSeoMessage(subject, ["foto", "titulo"]),
    "Hola, vengo de la web de CodeBalance. Quiero que me encuentren cuando buscan “tortas de cumpleaños en Corrientes”. Me gustaría mejorar el título y las fotos. ¿Me pasan un presupuesto?"
  );
});

test("every kind of work can be recommended", () => {
  const reachable = new Set([["titulo"], ["direccion"], ["foto"]].map((fixes) => recommendSeo(fixes).id));
  assert.equal(reachable.size, SEO_TYPES.length);
  assert.equal(recommendSeo([]), null);
  assert.equal(recommendSeo(["titulo", "direccion"]).id, "tecnico");
});
