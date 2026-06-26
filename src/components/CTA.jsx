export default function CTA() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <p className="eyebrow">Your next clear morning starts here</p>
      <h2 id="cta-title">Make room for the work only your team can do.</h2>
      <a className="button button--light" href="#pricing">
        Start building free{" "}
        <img
          className="icon icon--inverse"
          src="/assets/arrow-trending-up.svg"
          alt=""
        />
      </a>
    </section>
  );
}
