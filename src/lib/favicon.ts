import { getBrandSeason, type BrandSeason } from "./season";

export const FAVICONS: Record<BrandSeason, string> = {
  default: "/favicon.ico",
  "festive-red": "/favicon-festive-red.ico",
  "festive-blue": "/favicon-festive-blue.ico",
};

export function getFaviconHref(date: Date = new Date()): string {
  return FAVICONS[getBrandSeason(date)];
}
