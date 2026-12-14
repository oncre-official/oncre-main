const BRAND_TIME_ZONE = "Africa/Lagos";

export type BrandSeason = "default" | "festive-red" | "festive-blue";

function getMonthAndDay(date: Date): { month: number; day: number } {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: BRAND_TIME_ZONE,
      month: "numeric",
      day: "numeric",
    }).formatToParts(date);

    const month = Number(parts.find((p) => p.type === "month")?.value);
    const day = Number(parts.find((p) => p.type === "day")?.value);

    if (Number.isFinite(month) && Number.isFinite(day)) {
      return { month, day };
    }
  } catch {
    // Fall back to UTC if the runtime lacks timezone data.
  }

  return { month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

/**
 * Returns the active seasonal brand variant for the given date:
 * - Dec 1 – Dec 26: "festive-red" (Christmas)
 * - Dec 27 – Jan 5: "festive-blue" (New Year)
 * - Jan 6 – Nov 30: "default"
 */
export function getBrandSeason(date: Date = new Date()): BrandSeason {
  const { month, day } = getMonthAndDay(date);

  if (month === 12 && day >= 1 && day <= 26) {
    return "festive-red";
  }

  if ((month === 12 && day >= 27) || (month === 1 && day <= 5)) {
    return "festive-blue";
  }

  return "default";
}
