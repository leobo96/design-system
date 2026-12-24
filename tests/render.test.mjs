import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { pickActive } from "../dist/layout/SiteLayout/pickActive.js";
import { InstallCommand } from "../dist/components/InstallCommand/InstallCommand.js";
import { Slab } from "../dist/layout/Slab/Slab.js";
import { Sidebar } from "../dist/layout/Sidebar/Sidebar.js";
import { RevealList } from "../dist/components/RevealList/RevealList.js";
import { PageFoot } from "../dist/layout/PageFoot/PageFoot.js";

const at = (id, top) => ({ id, top, limit: 65 });

test("the section a jump lands on is current, not the one before it", () => {
  const page = [at("about", -800), at("toolkit", 57), at("projects", 900)];
  assert.equal(pickActive(page, "#toolkit", "home"), "toolkit");
  assert.equal(pickActive([at("about", 400)], "", "home"), "home");
});

test("sections side by side: the first, unless the address names the other", () => {
  const page = [at("toolkit", -700), at("projects", 57), at("notes", 57)];
  assert.equal(pickActive(page, "", "home"), "projects");
  assert.equal(pickActive(page, "#notes", "home"), "notes");
  assert.equal(pickActive(page, "#toolkit", "home"), "projects");
});

test("a command keeps its text; only a flag is kept unbreakable", () => {
  const html = renderToStaticMarkup(h(InstallCommand, { command: "claude plugin add --yes qa@96-toolkit" }));
  assert.match(html, /whitespace-nowrap">--yes</);
  assert.match(html, /wrap-anywhere">qa@96-toolkit</);
  assert.doesNotMatch(html, /<wbr/);
  assert.match(renderToStaticMarkup(h(InstallCommand, { command: "x", prompt: "" })), /^(?!.*aria-hidden="true">\$)/);
});

test("a slab takes its surface from the page and turns its content dark", () => {
  const html = renderToStaticMarkup(h(Slab, null, "story"));
  assert.match(html, /^<div class="[^"]*bg-surface-dark"><div data-theme="dark"/);
});

test("a sidebar row shows its nested parts and marks the current page", () => {
  const groups = [{ id: "plugins", title: "Plugins", items: [{ label: "96 QA", href: "/qa/", sections: [{ id: "skills", title: "Skills", items: [{ label: "sign-off", href: "/qa/sign-off/" }] }] }] }];
  const html = renderToStaticMarkup(h(Sidebar, { label: "Docs", groups, current: "/qa/sign-off/" }));
  assert.match(html, /data-group-part="skills"/);
  assert.match(html, /href="\/qa\/sign-off\/" aria-current="page"/);
});

test("a page foot with neither a date nor an edit link renders nothing", () => {
  assert.equal(renderToStaticMarkup(h(PageFoot, { lang: "en", t: () => ({}) })), "");
});

test("a stacked linked row is ruled below and lights that edge", () => {
  const row = renderToStaticMarkup(h(RevealList.Item, { variant: "entry", linked: true, stack: true }, "x"));
  assert.match(row, /border-t-0/);
  assert.match(row, /border-b\b/);
  assert.match(row, /hover:border-b-border-hover/);
  assert.doesNotMatch(row, /col-span-full/);
});
