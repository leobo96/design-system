// Static labels carry an i18n key; page titles (skill names, concept titles) stay as they are.
export const labelOf = (t, lang, item) => (item.key && t(lang)[item.key]) || item.title;
export const hrefFor = (basePath, lang, href) => `${basePath()}/${lang}/${href}`;
//# sourceMappingURL=docsSidebar.js.map