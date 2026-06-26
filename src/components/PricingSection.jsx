"use client";

import { useEffect, useRef } from "react";
import PricingCard from "./PricingCard";
import { formatPrice } from "@/utils/calculatePrice";
import { billingMatrix, pricingMatrix } from "@/utils/pricingMatrix";

const plans = Object.entries(pricingMatrix);

export default function PricingSection() {
  const controlsRef = useRef({ currency: "USD", billing: "monthly" });
  const priceRefs = useRef({});
  const periodRefs = useRef({});

  const updatePrices = () => {
    const { currency, billing } = controlsRef.current;
    plans.forEach(([plan]) => {
      const node = priceRefs.current[plan];
      const period = periodRefs.current[plan];
      if (node) node.textContent = formatPrice(plan, currency, billing);
      if (period) period.textContent = billingMatrix[billing].label;
    });
  };

  useEffect(() => {
    updatePrices();
  }, []); // Update DOM text only; pricing cards never re-render.

  const setCurrency = (event) => {
    controlsRef.current.currency = event.target.value;
    updatePrices();
  };
  const setBilling = (event) => {
    controlsRef.current.billing = event.currentTarget.dataset.billing;
    document
      .querySelectorAll("[data-billing]")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(button === event.currentTarget),
        ),
      );
    updatePrices();
  };

  return (
    <section
      id="pricing"
      className="section section--pricing"
      aria-labelledby="pricing-title"
    >
      <div className="section-heading pricing-heading">
        <div>
          <p className="eyebrow">Simple, transparent pricing</p>
          <h2 id="pricing-title">Invest in work that flows.</h2>
        </div>
        <div className="pricing-controls" aria-label="Pricing controls">
          <div
            className="billing-toggle"
            role="group"
            aria-label="Billing cycle"
          >
            <button
              type="button"
              data-billing="monthly"
              aria-pressed="true"
              onClick={setBilling}
            >
              Monthly
            </button>
            <button
              type="button"
              data-billing="annual"
              aria-pressed="false"
              onClick={setBilling}
            >
              Annual <span>Save 20%</span>
            </button>
          </div>
          <label className="currency-select">
            Currency
            <select
              defaultValue="USD"
              onChange={setCurrency}
              aria-label="Currency"
            >
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </label>
        </div>
      </div>
      <div className="pricing-grid">
        {plans.map(([id, tier]) => (
          <PricingCard
            key={id}
            tier={tier}
            featured={id === "pro"}
            priceRef={(node) => {
              priceRefs.current[id] = node;
            }}
            periodRef={(node) => {
              periodRefs.current[id] = node;
            }}
            initialPrice={formatPrice(id, "USD", "monthly")}
            initialPeriod={billingMatrix.monthly.label}
          />
        ))}
      </div>
    </section>
  );
}
