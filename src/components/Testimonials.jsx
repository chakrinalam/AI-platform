export default function Testimonials() {
  return (
    <section className="proof-section" aria-label="Customer stories">
      <p className="eyebrow">Trusted by teams who value their time</p>
      <blockquote>
        “NeuralFlow replaced the busywork between our tools with a system that
        actually thinks ahead.”
      </blockquote>
      <footer>
        <span className="avatar" aria-hidden="true">
          SR
        </span>
        <span>
          <strong>Samira Rao</strong>
          <br />
          Operations Director, Aster & Co.
        </span>
      </footer>
      <div className="proof-stats">
        <span>
          <b>42%</b> faster handoffs
        </span>
        <span>
          <b>8.5 hrs</b> saved per person, weekly
        </span>
        <span>
          <b>99.9%</b> workflow uptime
        </span>
      </div>
    </section>
  );
}
