import assert from "node:assert/strict";
import { test } from "node:test";
import {
  MAX_MINUTES,
  MINUTES_STEP,
  changeMinutes,
  createSystemMessage,
  formatMinutes,
  getMonthlyHours,
  recommendSystem,
  toggleTask,
} from "./manual-tasks.ts";

test("adds up the month from the minutes of each day", () => {
  assert.equal(getMonthlyHours({}), 0);
  assert.equal(getMonthlyHours({ ventas: 30, stock: 30 }), 22);
  assert.equal(getMonthlyHours({ ventas: 15 }), 6);
});

test("recommends what solves the most time", () => {
  assert.equal(recommendSystem({}), null);
  assert.equal(recommendSystem({ ventas: 30, avisos: 45 }).id, "automatizacion");
  assert.equal(recommendSystem({ buscar: 60, stock: 45 }).id, "datos");
  assert.equal(recommendSystem({ ventas: 30, avisos: 30 }).id, "gestion");
});

test("toggling twice leaves things as they were, and minutes stay in range", () => {
  const start = { ventas: 45 };
  assert.deepEqual(toggleTask(toggleTask(start, "stock"), "stock"), start);
  assert.equal(changeMinutes({ ventas: MAX_MINUTES }, "ventas", MINUTES_STEP).ventas, MAX_MINUTES);
  assert.equal(changeMinutes({ ventas: MINUTES_STEP }, "ventas", -MINUTES_STEP).ventas, MINUTES_STEP);
});

test("time and message read naturally", () => {
  assert.equal(formatMinutes(45), "45 min");
  assert.equal(formatMinutes(60), "1 h");
  assert.equal(formatMinutes(90), "1 h 30 min");
  assert.equal(
    createSystemMessage({ stock: 30, ventas: 30 }),
    "Hola, vengo de la web de CodeBalance. Hoy hago a mano: anotar ventas y contar stock. Me lleva unas 22 horas por mes. Quiero un sistema de gestión. ¿Me pasan un presupuesto?"
  );
  assert.ok(!createSystemMessage({}).includes("0 horas"));
});
