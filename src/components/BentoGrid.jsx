"use client";

import { useEffect, useState } from "react";

const features = [
  {
    icon: "/assets/cube-16-solid.svg",
    title: "Intent-aware automations",
    text: "Turn plain-language requests into reliable, multi-step workflows.",
  },
  {
    icon: "/assets/chart-pie.svg",
    title: "One calm control room",
    text: "See every system, handoff, and approval without tab-hopping.",
  },
  {
    icon: "/assets/cog-8-tooth.svg",
    title: "Guardrails built in",
    text: "Human review, permissions, and audit trails where they matter.",
  },
  {
    icon: "/assets/search.svg",
    title: "Signals that explain themselves",
    text: "Spot bottlenecks early with context-rich operational insights.",
  },
];

export default function BentoGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");
    const syncLayout = () => setIsMobile(media.matches);
    syncLayout();
    media.addEventListener("change", syncLayout);
    return () => media.removeEventListener("change", syncLayout);
  }, []);

  return (
    <div
      className={`feature-wrapper ${isMobile ? "feature-wrapper--mobile" : ""}`}
    >
      <div className="bento-grid" aria-label="NeuralFlow features">
        {features.map((feature, index) => (
          <button
            className={`bento-card ${activeIndex === index ? "is-active" : ""}`}
            key={feature.title}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <img className="bento-card__icon" src={feature.icon} alt="" />
            <span className="bento-card__number">0{index + 1}</span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
            <img
              className="bento-card__arrow"
              src="/assets/chevron-right.svg"
              alt=""
            />
          </button>
        ))}
      </div>
      <div className="accordion" aria-label="NeuralFlow features">
        {features.map((feature, index) => {
          const expanded = activeIndex === index;
          return (
            <article
              className={`accordion-item ${expanded ? "is-open" : ""}`}
              key={feature.title}
            >
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setActiveIndex(index)}
              >
                <span>
                  <b>0{index + 1}</b>
                  {feature.title}
                </span>
                <img
                  className="icon"
                  src={
                    expanded
                      ? "/assets/chevron-up.svg"
                      : "/assets/chevron-down.svg"
                  }
                  alt=""
                />
              </button>
              <div className="accordion-item__content">
                <p>{feature.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
