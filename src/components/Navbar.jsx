export default function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="NeuralFlow home">
        Neural<span>Flow</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#features">Platform</a>
        <a href="#pricing">Pricing</a>
        <a href="#stories">Customers</a>
      </nav>
      <a className="button button--small button--light" href="#pricing">
        Start free{" "}
        <img
          className="icon icon--inverse"
          src="/assets/arrow-trending-up.svg"
          alt=""
        />
      </a>
    </header>
  );
}
