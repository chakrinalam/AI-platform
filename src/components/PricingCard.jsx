import React from "react";

function PricingCard({
  tier,
  featured,
  priceRef,
  periodRef,
  initialPrice,
  initialPeriod,
}) {
  return (
    <article
      className={`pricing-card ${featured ? "pricing-card--featured" : ""}`}
    >
      {featured && <span className="pricing-card__badge">Most popular</span>}
      <p className="eyebrow">{tier.name}</p>
      <p className="pricing-card__description">{tier.description}</p>
      <div className="pricing-card__price-row">
        <span ref={priceRef} className="pricing-card__price" aria-live="polite">
          {initialPrice}
        </span>
        <span ref={periodRef} className="pricing-card__period">
          {initialPeriod}
        </span>
      </div>
      <a
        className={featured ? "button button--light" : "button button--outline"}
        href={`mailto:hello@neuralflow.ai?subject=${encodeURIComponent(
          `NeuralFlow ${tier.name} plan enquiry`,
        )}`}
      >
        Start building <span aria-hidden="true">→</span>
      </a>
      <ul className="pricing-card__features">
        {tier.features.map((feature) => (
          <li key={feature}>
            <span aria-hidden="true">✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default React.memo(PricingCard);
