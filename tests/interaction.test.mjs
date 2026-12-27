// What static markup cannot show: opening and closing, Esc, focus return,
// outside clicks and the theme shared between instances.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "https://example.test/", pretendToBeVisual: true });
const { window } = dom;
for (const key of ["window", "document", "localStorage", "Node", "Element", "HTMLElement", "Event", "MouseEvent", "KeyboardEvent"])
  Object.defineProperty(globalThis, key, { value: key === "window" ? window : window[key], configurable: true, writable: true });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
// jsdom has neither layout nor modal dialogs.
window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
window.Element.prototype.scrollIntoView = function () {};
window.Element.prototype.scrollTo = function () {};
window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
window.HTMLDialogElement.prototype.close = function () {
  if (!this.open) return;
  this.open = false;
  this.dispatchEvent(new window.Event("close"));
};

const { act, createElement: h } = await import("react");
const { createRoot } = await import("react-dom/client");
const ds = await import("../dist/index.js");
const { useTitleFocus } = await import("../dist/layout/WikiLayout/useTitleFocus.js");
const { useTheme } = await import("../dist/layout/WikiLayout/useTheme.js");

let root;
let container;
beforeEach(() => {
  container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  localStorage.clear();
});

const render = (el) => act(() => root.render(el));
const $ = (selector) => container.querySelector(selector);
const click = (el) => act(() => el.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true })));
const fire = (el, event) => act(() => el.dispatchEvent(event));
const escape = () => new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });

const OPTIONS = [{ code: "en", label: "English" }, { code: "it", label: "Italiano" }];
const language = (props) => h(ds.LanguageSwitch, { label: "Language", current: "en", options: OPTIONS, ...props });
const button = () => $('button[aria-label="Language"]');

test("the language list opens, and Esc closes it and returns focus", () => {
  render(language());
  click(button());
  assert.equal(button().getAttribute("aria-expanded"), "true");
  assert.equal($("ul").hidden, false);
  const option = $("ul button");
  option.focus();
  fire(option, escape());
  assert.equal($("ul").hidden, true);
  assert.ok(document.activeElement === button(), "focus is elsewhere");
});

test("a press outside closes the language list; one inside does not", () => {
  render(language());
  click(button());
  fire($("ul"), new window.MouseEvent("pointerdown", { bubbles: true }));
  assert.equal($("ul").hidden, false);
  fire(document.body, new window.MouseEvent("pointerdown", { bubbles: true }));
  assert.equal($("ul").hidden, true);
});

test("picking a language without an address reports it and returns focus", () => {
  const picked = [];
  render(language({ onSelect: (code) => picked.push(code) }));
  click(button());
  click($("ul li:last-child button"));
  assert.deepEqual(picked, ["it"]);
  assert.ok(document.activeElement === button(), "focus is elsewhere");
});

const menu = { label: "Menu", closeLabel: "Close menu", navLabel: "Sections", groups: [{ id: "g", items: [{ label: "Stack", href: "#stack" }] }] };
const opener = () => $('header button[aria-label="Menu"]');

test("the phone menu opens as a dialog and closing it returns focus", () => {
  render(h(ds.PhoneHeader, { brand: "LB", menu }));
  click(opener());
  assert.equal($("dialog").open, true);
  assert.equal(document.documentElement.style.overflow, "hidden");
  click($('dialog button[aria-label="Close menu"]'));
  assert.equal($("dialog").open, false);
  assert.equal(document.documentElement.style.overflow, "");
  assert.ok(document.activeElement === opener(), "focus is elsewhere");
});

test("a link closes the phone menu and keeps focus off the menu button", () => {
  render(h(ds.PhoneHeader, { brand: "LB", menu }));
  click(opener());
  click($('dialog a[href="#stack"]'));
  assert.equal($("dialog").open, false);
  assert.ok(document.activeElement !== opener(), "focus returned");
});

test("Show more in the rail focuses the last link of the body", () => {
  render(h(ds.Rail, { head: "LB", foot: "foot" }, h("ul", null, h("li", null, h("a", { href: "#a" }, "a")), h("li", null, h("a", { href: "#b" }, "b")))));
  click($('button[aria-label="Show more in sidebar"]'));
  assert.ok(document.activeElement === $('a[href="#b"]'), "focus is elsewhere");
});

function TitlePage({ pathname }) {
  useTitleFocus(pathname);
  return h("h1", { id: "page-title", tabIndex: -1 }, pathname);
}

test("the wiki title takes focus after a client-side navigation, not on first load", () => {
  render(h(TitlePage, { pathname: "/a" }));
  assert.ok(document.activeElement !== $("#page-title"), "focused on load");
  render(h(TitlePage, { pathname: "/b" }));
  assert.ok(document.activeElement === $("#page-title"), "focus is elsewhere");
});

function ThemeProbe({ name }) {
  const { theme, toggleTheme } = useTheme({ storageKey: "test-theme" });
  return h("button", { id: name, onClick: toggleTheme }, theme);
}

test("a theme change reaches every instance, the page and storage", () => {
  render(h("div", null, h(ThemeProbe, { name: "a" }), h(ThemeProbe, { name: "b" })));
  click($("#a"));
  assert.equal($("#b").textContent, "dark");
  assert.equal(document.documentElement.dataset.theme, "dark");
  assert.equal(localStorage.getItem("test-theme"), "dark");
});

test("a saved dark theme is read back without rewriting it", () => {
  localStorage.setItem("test-theme", "dark");
  const { setItem } = window.Storage.prototype;
  let writes = 0;
  window.Storage.prototype.setItem = function (...args) { writes += 1; setItem.apply(this, args); };
  try {
    render(h(ThemeProbe, { name: "a" }));
  } finally {
    window.Storage.prototype.setItem = setItem;
  }
  assert.equal($("#a").textContent, "dark");
  assert.equal(writes, 0);
});

// Safari does not focus a button on click, so Esc would never reach the switch.
test("opening the language list puts focus on its button", () => {
  render(language());
  click(button());
  assert.ok(document.activeElement === button(), "focus is elsewhere");
});
