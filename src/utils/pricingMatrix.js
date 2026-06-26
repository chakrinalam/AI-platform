export const pricingMatrix = {
  basic: {
    name: "Starter",
    monthlyRate: 20,
    description: "For focused individuals",
    features: ["2,000 workflow runs", "3 AI automations", "Email support"],
  },
  pro: {
    name: "Scale",
    monthlyRate: 50,
    description: "For growing teams",
    features: [
      "20,000 workflow runs",
      "Unlimited automations",
      "Priority support",
      "Team workspaces",
    ],
  },
  enterprise: {
    name: "Enterprise",
    monthlyRate: 100,
    description: "For complex operations",
    features: [
      "Unlimited workflow runs",
      "Custom AI models",
      "Dedicated success lead",
      "Advanced security",
    ],
  },
};

export const currencyMatrix = {
  USD: { symbol: "$", tariff: 1, locale: "en-US", fractionDigits: 0 },
  INR: { symbol: "₹", tariff: 83, locale: "en-IN", fractionDigits: 0 },
  EUR: { symbol: "€", tariff: 0.92, locale: "de-DE", fractionDigits: 0 },
};

export const billingMatrix = {
  monthly: { months: 1, discountMultiplier: 1, label: "/ month" },
  annual: { months: 12, discountMultiplier: 0.8, label: "/ year" },
};
