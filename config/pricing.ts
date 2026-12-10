/**
 * Prices for the two services. The UK site shows pounds and the US site dollars.
 * A null price is not set yet: the page shows a [TODO] marker and the structured data leaves it out.
 * Carried over from Victor's 9 December 2026 decisions: audit 500, single workflow from 1,500 (UK),
 * running cost per workflow per month. The stack report price is not decided.
 */
export type Region = "uk" | "us";

export interface PriceLine {
  id: "spend-audit" | "stack-report" | "studio-build" | "studio-run";
  service: "stack-shrinker" | "implementation-studio";
  item: string;
  label: string | null;
  low: number | null;
  high: number | null;
  unit: "one-off" | "per month";
}

export const ukPricing: PriceLine[] = [
  { id: "spend-audit", service: "stack-shrinker", item: "AI Spend Audit", label: "£500", low: 500, high: 500, unit: "one-off" },
  { id: "stack-report", service: "stack-shrinker", item: "Monthly stack report", label: null, low: null, high: null, unit: "per month" },
  { id: "studio-build", service: "implementation-studio", item: "One workflow, built in 90 days", label: "£1,500–£4,000", low: 1500, high: 4000, unit: "one-off" },
  { id: "studio-run", service: "implementation-studio", item: "Running it after launch", label: "£300–£600", low: 300, high: 600, unit: "per month" },
];

export const usPricing: PriceLine[] = [
  { id: "spend-audit", service: "stack-shrinker", item: "AI Spend Audit", label: "$500", low: 500, high: 500, unit: "one-off" },
  { id: "stack-report", service: "stack-shrinker", item: "Monthly stack report", label: null, low: null, high: null, unit: "per month" },
  { id: "studio-build", service: "implementation-studio", item: "One workflow, built in 90 days", label: "$2,000–$5,000", low: 2000, high: 5000, unit: "one-off" },
  { id: "studio-run", service: "implementation-studio", item: "Running it after launch", label: "$400–$800", low: 400, high: 800, unit: "per month" },
];

export const pricing: Record<Region, PriceLine[]> = { uk: ukPricing, us: usPricing };

export const priceOf = (region: Region, id: PriceLine["id"]) => pricing[region].find((p) => p.id === id)!;

/** The visible price, or a [TODO] string the page renders as a marker. */
export const priceLabel = (region: Region, id: PriceLine["id"]) => priceOf(region, id).label ?? "[TODO: price]";
