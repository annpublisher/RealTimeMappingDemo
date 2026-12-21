// English localization helper for data keys and UI strings built in JavaScript.
// Static HTML in index.html is written directly in English; dynamic labels from JSON datasets
// and JS components are mapped to English via js/i18n/en.js.

import { en } from './en.js';

/** Active language code (English only). */
export const getLanguage = () => 'en';

/** Locale for numbers and dates. */
export const locale = () => 'en-US';

/**
 * Translates a dataset or UI string into English. `{name}` placeholders are filled from vars.
 */
export function tr(key, vars = {}) {
  const text = en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** Formats a number using the English locale. */
export const formatNumber = (value, maximumFractionDigits = 1) =>
  value.toLocaleString(locale(), { maximumFractionDigits });
