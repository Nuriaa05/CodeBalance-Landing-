import assert from "node:assert/strict";
import { test } from "node:test";
import { analyzeSales, createFinanceMessage, describeSales, recommendFinance } from "./break-even.ts";

const base = { price: 12000, unitCost: 7000, fixedCosts: 300000, sales: 80 };

test("finds the sale that covers fixed costs and what is left", () => {
  const result = analyzeSales(base);
  assert.deepEqual(result, { status: "gana", margin: 5000, profit: 100000, breakEven: 60 });
  assert.equal(recommendFinance(result).id, "control");
});

test("one sale short of breaking even, and exactly there", () => {
  const short = analyzeSales({ ...base, sales: 59 });
  assert.equal(short.status, "falta");
  assert.equal(describeSales(short, 59).title, "Te falta 1 venta para empatar.");
  assert.equal(analyzeSales({ ...base, sales: 60 }).status, "empata");
});

test("rounds up when costs do not divide evenly", () => {
  const result = analyzeSales({ ...base, fixedCosts: 301000, sales: 61 });
  assert.equal(result.breakEven, 61);
  assert.equal(result.status, "gana");
});

test("selling at a loss never breaks even", () => {
  const loss = analyzeSales({ ...base, price: 6000 });
  assert.equal(loss.breakEven, null);
  assert.match(describeSales(loss, 80).title, /perder \$\s1\.000/);
  assert.equal(describeSales(analyzeSales({ ...base, price: 7000 }), 80).title, "Cada venta te deja cero.");
  assert.equal(recommendFinance(loss).id, "precios");
});

test("without fixed costs every sale counts", () => {
  assert.equal(analyzeSales({ ...base, fixedCosts: 0, sales: 1 }).status, "gana");
});

test("the message never carries the figures", () => {
  for (const sales of [0, 60, 80]) assert.doesNotMatch(createFinanceMessage(analyzeSales({ ...base, sales })), /\d/);
});
