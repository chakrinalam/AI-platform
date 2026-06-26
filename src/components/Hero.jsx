export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <p className="hero__kicker">
        <span /> The operating system for thoughtful teams
      </p>
      <h1 id="hero-title">
        Your work is moving.
        <br />
        <em>Let it flow.</em>
      </h1>
      <p className="hero__copy">
        NeuralFlow turns scattered operations into intelligent systems—so your
        team can spend less time chasing work and more time shaping it.
      </p>
      <div className="hero__actions">
        <a className="button button--light" href="#pricing">
          Start building free{" "}
          <img
            className="icon icon--inverse"
            src="/assets/arrow-trending-up.svg"
            alt=""
          />
        </a>
        <a className="button button--secondary" href="#features">
          See how it works{" "}
          <img className="icon" src="/assets/chevron-down.svg" alt="" />
        </a>
      </div>
      <div className="hero-orbit" aria-hidden="true">
        <span className="orbit-dot orbit-dot--one" />
        <span className="orbit-dot orbit-dot--two" />
        <div className="hero-orbit__card">
          <img
            className="icon icon--inverse"
            src="/assets/arrow-path.svg"
            alt=""
          />
          <span>Live workflow</span>
          <b>Client onboarding</b>
          <i>Running smoothly</i>
        </div>
      </div>
    </section>
  );
}
