import { billingMatrix, currencyMatrix, pricingMatrix } from "./pricingMatrix";

export function calculatePrice(plan, currency, billing) {
  const tier = pricingMatrix[plan];
  const region = currencyMatrix[currency];
  const cycle = billingMatrix[billing];

  if (!tier || !region || !cycle) return 0;
  return Math.round(
    tier.monthlyRate * region.tariff * cycle.months * cycle.discountMultiplier,
  );
}

export function formatPrice(plan, currency, billing) {
  const region = currencyMatrix[currency];
  const amount = calculatePrice(plan, currency, billing).toLocaleString(
    region.locale,
    {
      minimumFractionDigits: region.fractionDigits,
      maximumFractionDigits: region.fractionDigits,
    },
  );
  return `${region.symbol}${amount}`;
}
