import assert from "node:assert/strict";
import { test } from "node:test";
import { createServiceData, createStructuredData, resolveSiteUrl, serializeStructuredData } from "./site.ts";

test("site URL prefers the configured address and drops the trailing slash", () => {
  assert.equal(
    resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://ejemplo.test/", VERCEL_PROJECT_PRODUCTION_URL: "otro.test" }),
    "https://ejemplo.test"
  );
});

test("site URL adds the protocol Vercel leaves out", () => {
  assert.equal(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "ejemplo.test" }), "https://ejemplo.test");
  assert.equal(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "ejemplo.test" }), "https://ejemplo.test");
});

test("an empty address falls back instead of breaking the build", () => {
  assert.equal(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "  ", VERCEL_PROJECT_PRODUCTION_URL: "ejemplo.test" }), "https://ejemplo.test");
  assert.equal(resolveSiteUrl({}), "http://localhost:3000");
});

test("structured data links the site to its organization with absolute URLs", () => {
  const [organization, website] = createStructuredData("https://ejemplo.test")["@graph"];
  assert.equal(website.publisher["@id"], organization["@id"]);
  assert.equal(organization.logo.url, "https://ejemplo.test/apple-icon.png");
  assert.ok(organization.logo.width >= 112);
  assert.equal(organization.address.addressLocality, "Resistencia");
});

test("service page points to the same organization and to its own path", () => {
  const siteUrl = "https://ejemplo.test";
  const [organization] = createStructuredData(siteUrl)["@graph"];
  const [service, breadcrumb] = createServiceData(siteUrl, {
    path: "/desarrollo-web",
    name: "Desarrollo web",
    description: "Páginas web",
    offers: [{ name: "Landing page", description: "Una sola página" }],
  })["@graph"];
  assert.equal(service.provider["@id"], organization["@id"]);
  assert.equal(service.hasOfferCatalog.itemListElement.length, 1);
  assert.equal(breadcrumb.itemListElement.at(-1).item, "https://ejemplo.test/desarrollo-web");
});

test("structured data cannot close its script tag", () => {
  assert.equal(serializeStructuredData({ a: "</script>" }), '{"a":"\\u003c/script>"}');
});
