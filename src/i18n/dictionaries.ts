import "server-only";
import type { Locale } from "./config";
import type en from "../../messages/en.json";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  bn: () => import("../../messages/bn.json").then((m) => m.default),
  en: () => import("../../messages/en.json").then((m) => m.default),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
