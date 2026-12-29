import assert from "node:assert/strict";
import { test } from "node:test";
import { AD_FORMATS, AD_GOALS, AD_HOOKS, MARKETING_TYPES, createMarketingMessage, getAdReplies, recommendMarketing } from "./ad-plan.ts";

test("the goal decides the kind of campaign", () => {
  const plan = { hook: "oferta", format: "historia" };
  const reachable = new Set(AD_GOALS.map((goal) => recommendMarketing({ ...plan, goal: goal.id }).id));
  assert.equal(reachable.size, MARKETING_TYPES.length);
});

test("every ad shows three reactions, and messages ask about what it offers", () => {
  for (const goal of AD_GOALS) {
    const firsts = AD_HOOKS.map((hook) => {
      const replies = getAdReplies({ goal: goal.id, hook: hook.id, format: "historia" });
      assert.equal(replies.length, 3);
      return replies[0];
    });
    assert.equal(new Set(firsts).size, goal.id === "consultas" ? AD_HOOKS.length : 1);
  }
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
