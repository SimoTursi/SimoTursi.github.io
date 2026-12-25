export const locales = ["en", "it"] as const;
export type Locale = (typeof locales)[number];

/** A text in both languages. */
export type Translated = Record<Locale, string>;

/** Content as written in /content: any text can be one string for both languages, or `{ en, it }`. */
export type Localised<T> = T extends string
  ? string extends T
    ? T | Translated
    : T
  : T extends object
    ? { [K in keyof T]: Localised<T[K]> }
    : T;

const isTranslated = (value: object): value is Translated =>
  Object.keys(value).length === locales.length && locales.every((locale) => locale in value);

/** Keeps one language: every `{ en, it }` becomes a plain string. */
export function pick(value: unknown, locale: Locale): unknown {
  if (Array.isArray(value)) return value.map((item) => pick(item, locale));
  if (typeof value !== "object" || value === null) return value;
  if (isTranslated(value)) return value[locale];
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, pick(item, locale)]));
}

/** English lives at the root, Italian under /it. `path` is the English address, starting with /. */
export const localePath = (locale: Locale, path: string) => (locale === "en" ? path : `/${locale}${path}`);

/** The English address of a page in any language, with the trailing slash. */
export function basePath(pathname: string) {
  const path = pathname.replace(/^\/it(?=\/|$)/, "");
  return path.endsWith("/") ? path : `${path}/`;
}

const numberLocale = { en: "en-GB", it: "it-IT" };

export const formatNumber = (value: number, locale: Locale, decimals?: number) =>
  value.toLocaleString(numberLocale[locale], {
    useGrouping: "always",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
