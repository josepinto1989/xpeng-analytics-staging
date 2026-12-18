import { chargeCostFromMaps, chargeEstimatedCost } from "./ownership-metadata.js";
import { hasValue } from "./dashboard-metrics.js";

export const chargeDate = row => String(row.date || row.startedAtUtc || "").slice(0, 10);

// A uniform price is an explicit scenario. It never writes to the history.
export function chargingCosts(charges, ownership, energyPrice = null, currency = "EUR") {
  const simulated = Number.isFinite(energyPrice) && energyPrice >= 0;
  const scenario = simulated ? { model: "flat", pricePerKwh: energyPrice, currency } : null;
  const entries = charges.map(charge => {
    const detail = scenario
      ? { cost: chargeEstimatedCost(charge, scenario), tariff: scenario }
      : chargeCostFromMaps(charge, ownership);
    return { charge, amount: detail.cost, currency: detail.tariff?.currency || "", source: simulated ? "simulation" : detail.source };
  });
  const costs = new Map();
  let deliveredKwh = 0;
  for (const { charge, amount, currency } of entries) {
    if (!hasValue(amount)) continue;
    costs.set(charge.chargeId, { amount, currency });
    if (hasValue(charge.batteryEnergyKwh)) deliveredKwh += Number(charge.batteryEnergyKwh);
  }
  const summary = costTotals(entries);
  const { totals, priced } = summary;
  const unitRate = totals.size === 1 && !totals.has("") && deliveredKwh > 0 && priced === charges.length &&
    charges.every((row) => hasValue(row.batteryEnergyKwh) && row.batteryEnergyKwh > 0 &&
      (row.energyCoveragePct === undefined || row.energyCoveragePct === 100))
    ? { currency: [...totals.keys()][0], amount: [...totals.values()][0] / deliveredKwh } : null;
  return { ...summary, costs, unitRate, entries, simulated };
}

export function costTotals(entries) {
  const totals = new Map();
  let priced = 0;
  for (const { amount, currency } of entries) {
    if (!hasValue(amount)) continue;
    priced++;
    totals.set(currency, (totals.get(currency) || 0) + amount);
  }
  const cost = totals.size === 1 ? totals.values().next().value : null;
  return { totals, cost, priced, count: entries.length };
}

export function costPerHundred(summary, distance) {
  return summary.cost != null && summary.priced === summary.count && distance > 0
    ? summary.cost / distance * 100 : null;
}

export function costCoverage(summary, t) {
  const basis = summary.simulated ? t("reportCostBasis") : t("pricedSessions");
  return basis + " " + summary.priced + "/" + summary.count;
}

export function formatChargingCostTotals(totals, locale, missingCurrency) {
  return [...totals].map(([currency, amount]) => currency
    ? new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount)
    : new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
      + (amount ? " " + missingCurrency : ""))
    .join(" / ") || "—";
}
