import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as ds from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);
const count = (s, re) => (s.match(re) ?? []).length;

test("a link card is one stretched title link; its other links sit above it", () => {
  const out = html(h(ds.Card, { title: "96 Toolkit", href: "/wiki", links: [{ label: "Source", href: "/src" }] }));
  assert.match(out, /<a [^>]*href="\/wiki"[^>]*class="[^"]*card-link/);
  assert.match(out, /relative z-10[^"]*"[^>]*><a [^>]*href="\/src"/);
  assert.doesNotMatch(out, /<a [^>]*>(?:(?!<\/a>).)*<a /);
});

test("an outlined card has the subtle border; a flat card has none", () => {
  assert.match(html(h(ds.Card, { title: "a" })), /border-border-subtle/);
  assert.doesNotMatch(html(h(ds.Card, { title: "a", variant: "flat" })), /border/);
});

test("the grid is a list, two columns on a phone unless told one", () => {
  const two = html(h(ds.CardGrid, null, h(ds.Card, { title: "a" }), h(ds.Card, { title: "b" })));
  assert.match(two, /^<ul class="[^"]*grid-cols-2[^"]*phone:grid-cols-3/);
  assert.equal(count(two, /<li/g), 2);
  assert.match(html(h(ds.CardGrid, { phone: 1 }, h(ds.Card, { title: "a" }))), /^<ul class="[^"]*grid-cols-1/);
});

test("the language button is closed and marks the current language in its list", () => {
  const out = html(h(ds.LanguageSwitch, { label: "Language: English", current: "en", options: [{ code: "en", label: "English", href: "/en/" }, { code: "it", label: "Italiano", href: "/it/" }] }));
  assert.match(out, /aria-expanded="false"/);
  assert.match(out, /href="\/en\/"[^>]*aria-current="true"/);
  assert.match(out, /href="\/it\/"[^>]*hrefLang="it"/i);
});

test("the theme switch is a bordered button with no word unless asked", () => {
  const out = html(h(ds.ThemeToggle, { theme: "light", onToggleTheme() {} }));
  assert.match(out, /role="switch"[^>]*aria-checked="false"/);
  assert.match(out, /border-border-subtle/);
  assert.doesNotMatch(out, />Light</);
  assert.match(html(h(ds.ThemeToggle, { theme: "dark", onToggleTheme() {} })), /aria-checked="true"/);
});

test("the phone menu keeps every group and link, nested parts included", () => {
  const out = html(h(ds.PhoneHeader, {
    brand: "B",
    menu: { label: "Menu", closeLabel: "Close menu", navLabel: "Primary", groups: [
      { id: "a", title: "Get started", items: [{ label: "Start", href: "/s" }] },
      { id: "b", title: "Plugins", items: [{ label: "QA", href: "/qa", sections: [{ id: "c", title: "Skills", items: [{ label: "sign-off", href: "/so" }] }] }] },
    ] },
  }));
  const dialog = out.match(/<dialog[\s\S]*<\/dialog>/)[0];
  for (const href of ["/s", "/qa", "/so"]) assert.ok(dialog.includes(`href="${href}"`), href);
  assert.match(dialog, /aria-label="Close menu"/);
  assert.match(out, /aria-label="Menu"[^>]*aria-expanded="false"|aria-expanded="false"[^>]*aria-label="Menu"/);
});

test("a collapsed rail hides its body and keeps the foot", () => {
  const out = html(h(ds.Rail, { expanded: false, onToggle() {}, head: "LB", foot: h("a", { href: "/gh" }, "GitHub") }, h("a", { href: "#about" }, "About")));
  assert.match(out, /id="rail-body"[^>]*inert[^>]*>/);
  const body = out.match(/<div[^>]*id="rail-body"[^>]*>(?:(?!<\/div>).)*<\/div>/)[0];
  assert.doesNotMatch(body, /href="\/gh"/);
  assert.match(out, /href="\/gh"/);
});

test("a left rail has no collapse toggle", () => {
  const out = html(h(ds.Rail, { side: "left", head: "B", onToggle() {} }, "nav"));
  assert.doesNotMatch(out, /aria-expanded/);
});

test("the last crumb is the current page and is never a link", () => {
  const out = html(h(ds.Breadcrumb, { label: "Breadcrumb", crumbs: [{ title: "Plugins", href: "/p" }, { title: "Triage", href: "/p/t" }] }));
  assert.doesNotMatch(out, /href="\/p\/t"/);
  assert.match(out, /aria-current="page"[^>]*>Triage</);
});

test("the filter field offers a clear button only when it holds text", () => {
  const props = { label: "Filter skills", clearLabel: "Clear", onChange() {} };
  assert.doesNotMatch(html(h(ds.FilterField, { ...props, value: "" })), /aria-label="Clear"/);
  assert.match(html(h(ds.FilterField, { ...props, value: "x" })), /aria-label="Clear"/);
});

test("a flat link card underlines its title, so it is not mistaken for a static one", () => {
  assert.match(html(h(ds.Card, { title: "Sentry", href: "#s", variant: "flat" })), /class="card-link[^"]* underline /);
});

test("a nested heading is indented under the one before it", () => {
  const out = html(h(ds.OnThisPage, { label: "On this page", variant: "rail", headings: [{ id: "a", title: "Skills" }, { id: "b", title: "QA", level: 3 }] }));
  assert.match(out, /<li class="pl-16"><a href="#b"/);
});

test("a docs trail whose last crumb names the page under another label is not doubled", () => {
  const page = h(ds.DocsPageLayout, { lang: "en", t, basePath: () => "", prevNext: () => ({ prev: null, next: null }), sidebar, href: "plugins/", crumbs: [{ title: "Plugins", href: "plugins/" }, { title: "All plugins" }], type: "Plugins", where: [], title: "Plugins", headings: [], children: "body" });
  const trail = wiki("/en/plugins/", page).match(/<nav aria-label="Breadcrumb">[\s\S]*?<\/nav>/)[0];
  assert.equal(count(trail, /<li/g), 2);
});

test("a not-found page can ask for the landing frame, so it keeps navigation", () => {
  const out = html(h(ds.WikiLayout, { pathname: "/en/nope/", frame: "landing", basePath: () => "", isLang: (v) => v === "en", t, Ast: () => null, searchEntries: () => [], shim: "", themeScript: "", navItems: [["start", "start"]], siteName: "96", openEvent: "o", sourceUrl: "#", children: "404" }));
  assert.match(out, /rail:grid-cols-page/);
});

test("the type jump nav links each type with its count", () => {
  const out = html(h(ds.TypeNav, { label: "Jump to type", items: [{ label: "Rules", href: "#rules", count: 27 }] }));
  assert.match(out, /<nav aria-label="Jump to type"/);
  assert.match(out, /href="#rules"[\s\S]*Rules[\s\S]*27/);
});

const t = () => ({ skipToContent: "Skip", languageLabel: "Language", navPlugins: "Plugins", sections: "Sections", breadcrumb: "Breadcrumb", onThisPage: "On this page", by: "by L", source: "source", previous: "Previous", next: "Next", start: "Docs", primaryNav: "Primary" });
const sidebar = { groups: [{ id: "plugins", items: [{ title: "All plugins", href: "plugins/" }, { title: "QA", href: "plugins/qa/" }] }] };
const wiki = (pathname, children) =>
  html(h(ds.WikiLayout, {
    pathname, basePath: () => "", isLang: (v) => v === "en" || v === "it", t, Ast: () => h("span", null, "*"),
    searchEntries: () => [], shim: "", themeScript: "", navItems: [["start", "start"]], siteName: "96 Toolkit",
    openEvent: "open", sourceUrl: "https://example.com", sidebar, children,
  }));

test("the wiki home has the right rail; its menu keeps every docs link", () => {
  const out = wiki("/en/", "home");
  assert.match(out, /rail:grid-cols-page/);
  const menu = out.match(/<dialog[^>]*aria-label="Primary"[\s\S]*?<\/dialog>/)[0];
  assert.match(menu, /href="\/en\/plugins\/qa\/"/);
});

test("a docs page draws the left rail with the wiki brand and ends its trail on the page", () => {
  const page = h(ds.DocsPageLayout, {
    lang: "en", t, basePath: () => "", prevNext: () => ({ prev: null, next: null }), sidebar, href: "plugins/qa/",
    crumbs: [{ title: "Plugins", href: "plugins/" }], type: "Plugin", where: [], title: "QA", headings: [], children: "body",
  });
  const out = wiki("/en/plugins/qa/", page);
  assert.doesNotMatch(out, /rail:grid-cols-page/);
  assert.match(out, /<aside aria-label="Sidebar"[\s\S]*96 Toolkit[\s\S]*aria-label="Search"/);
  assert.match(out, /aria-current="page"[^>]*>QA</);
});

test("without script the phone links are listed outside the menu dialog", () => {
  const out = html(h(ds.PhoneHeader, { brand: "B", menu: { label: "Menu", closeLabel: "Close", navLabel: "Primary", groups: [{ id: "a", items: [{ label: "Start", href: "/s" }] }] } }));
  assert.match(out, /<noscript>[\s\S]*href="\/s"[\s\S]*<\/noscript>/);
});

test("a current section is marked as a place on the page, a current page as the page", () => {
  const out = html(h(ds.NavList, { label: "n", items: [{ label: "a", href: "#a", current: true }, { label: "b", href: "/b", current: true }] }));
  assert.match(out, /href="#a" aria-current="true"/);
  assert.match(out, /href="\/b" aria-current="page"/);
});

test("the docs rail scrolls its body, not its controls", () => {
  const out = html(h(ds.Rail, { side: "left", head: "BRAND" }, "nav"));
  assert.ok(out.indexOf("BRAND") < out.indexOf("data-rail-scroll"));
});

test("a filled card has a fill and no border", () => {
  const out = html(h(ds.Card, { title: "can spawn", variant: "filled" }));
  assert.match(out, /bg-surface-card/);
  assert.doesNotMatch(out, /border-|[" ]border[" ]/);
});

test("the theme switch draws both knob positions from the page theme, not from state", () => {
  const word = html(h(ds.ThemeToggle, { theme: "light", onToggleTheme() {}, showWord: true }));
  assert.match(word, /dark:translate-x-16/);
  assert.match(word, />Light<[\s\S]*>Dark</);
});

test("a column of profile links uses the short label; a row keeps the full one", () => {
  const links = [{ label: "Instagram @leobo96", short: "Instagram", href: "/i" }];
  assert.match(html(h(ds.ProfileLinks, { label: "p", links, direction: "column" })), />Instagram ↗</);
  assert.match(html(h(ds.ProfileLinks, { label: "p", links })), />Instagram @leobo96 ↗</);
});
