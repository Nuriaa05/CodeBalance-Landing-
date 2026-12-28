import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { SERVICE_LIST } from "./services.ts";

test("titles and descriptions fit in a search result", () => {
  for (const { title, description, path } of SERVICE_LIST) {
    assert.ok(title.length <= 62, `${path}: título de ${title.length}`);
    assert.ok(description.length >= 110 && description.length <= 160, `${path}: descripción de ${description.length}`);
  }
});

test("no two services share an address, a title or a description", () => {
  for (const key of ["path", "title", "description", "name"]) {
    assert.equal(new Set(SERVICE_LIST.map((service) => service[key])).size, SERVICE_LIST.length, key);
  }
});

test("every service in the list has its page", () => {
  for (const { path } of SERVICE_LIST) {
    assert.ok(existsSync(new URL(`../app${path}/page.tsx`, import.meta.url)), `falta app${path}/page.tsx`);
  }
});
