/**
 * Where a visitor came from, kept in memory for this visit only: no cookies, no browser storage, no third party.
 * The booking form sends it with the enquiry.
 */
export const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export interface Visit extends Record<(typeof utmKeys)[number], string> {
  landing_page: string;
  referrer: string;
}

export function readVisit(search: string, pathname: string, referrer: string): Visit {
  const params = new URLSearchParams(search);
  const utms = Object.fromEntries(utmKeys.map((k) => [k, (params.get(k) || "").slice(0, 200)])) as Record<(typeof utmKeys)[number], string>;
  return { ...utms, landing_page: pathname, referrer: referrer.split("?")[0].slice(0, 300) };
}

let visit: Visit | null = null;

/** Records the first page of the visit. Later pages do not overwrite it. */
export function rememberVisit(): Visit {
  visit ??= readVisit(window.location.search, window.location.pathname, document.referrer);
  return visit;
}
