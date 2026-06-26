export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <a href="#top" className="brand">
          Neural<span>Flow</span>
        </a>
        <p>AI-native operations for teams with better things to do.</p>
        <a className="footer-email" href="mailto:hello@neuralflow.ai">
          hello@neuralflow.ai ↗
        </a>
      </div>
      <nav aria-label="Product">
        <h3>Product</h3>
        <a href="#features">Platform</a>
        <a href="#pricing">Pricing</a>
        <a href="#features">Security</a>
        <a href="#stories">Customer stories</a>
      </nav>
      <nav aria-label="Company">
        <h3>Company</h3>
        <a href="#top">About</a>
        <a href="mailto:hello@neuralflow.ai">Contact</a>
        <a href="#pricing">Start free</a>
        <a href="#features">Careers</a>
      </nav>
      <div className="footer-bottom">
        <small>© 2026 NeuralFlow, Inc. All rights reserved.</small>
        <span>
          <a href="#top">Privacy</a>
          <a href="#top">Terms</a>
          <a href="#top" aria-label="NeuralFlow on LinkedIn">
            LinkedIn
          </a>
        </span>
      </div>
    </footer>
  );
}
