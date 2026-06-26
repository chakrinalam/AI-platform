import BentoGrid from "./BentoGrid";

export default function FeatureSection() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="section-heading">
        <p className="eyebrow">Designed for momentum</p>
        <h2 id="features-title">The work behind your best work, handled.</h2>
        <p>
          NeuralFlow lets your team build reliable systems without making the
          systems feel heavy.
        </p>
      </div>
      <BentoGrid />
    </section>
  );
}
