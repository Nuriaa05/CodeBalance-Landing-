import assert from "node:assert/strict";
import { test } from "node:test";
import { AD_FORMATS, AD_GOALS, AD_HOOKS, MARKETING_TYPES, createMarketingMessage, recommendMarketing } from "./ad-plan.ts";

test("the goal decides the kind of campaign", () => {
  const plan = { hook: "oferta", format: "historia" };
  const reachable = new Set(AD_GOALS.map((goal) => recommendMarketing({ ...plan, goal: goal.id }).id));
  assert.equal(reachable.size, MARKETING_TYPES.length);
});

test("every combination produces a different message", () => {
  const messages = AD_GOALS.flatMap((goal) =>
    AD_HOOKS.flatMap((hook) =>
      AD_FORMATS.map((format) => createMarketingMessage({ goal: goal.id, hook: hook.id, format: format.id }))
    )
  );
  assert.equal(new Set(messages).size, 27);
  assert.equal(
    messages[0],
    "Hola, vengo de la web de CodeBalance. Quiero una campaña para que me escriban más clientes, mostrando una oferta en historias. ¿Me pasan un presupuesto?"
  );
});
