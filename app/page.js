const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <nav aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Iota home">iota<span>.</span></a>
          <div className="nav-links">
            <a href="#why-iota">Why Iota</a>
            <a href="#process">How it works</a>
            <a href="#stories">Stories</a>
          </div>
          <a className="nav-cta" href="#consultation">Start your solar plan <Arrow /></a>
        </nav>

        <div className="hero-copy">
          <p className="eyebrow"><i />Independent energy, beautifully made</p>
          <h1>The future is<br /><em>bright at home.</em></h1>
          <p className="intro">Iota makes it simple to turn sunlight into a calmer, cleaner, more independent way to live.</p>
          <a className="button button-light" href="#consultation">Plan your system <Arrow /></a>
        </div>
        <div className="sun-disc" aria-hidden="true" />
        <div className="hero-footer">
          <span>01 — IOTA ENERGY</span>
          <span>DESIGNED FOR EVERYDAY LIGHT</span>
          <a href="#why-iota" aria-label="Explore Iota">Scroll to explore ↓</a>
        </div>
      </section>

      <section className="statement" id="why-iota">
        <p className="eyebrow dark"><i />More than panels</p>
        <div className="statement-grid">
          <h2>Energy that feels<br />good to <em>come home to.</em></h2>
          <div>
            <p>From the first sketch to the first sun-powered morning, Iota brings technical precision and human care to every rooftop.</p>
            <a className="text-link" href="#process">Meet the Iota approach <Arrow /></a>
          </div>
        </div>
        <div className="metrics" aria-label="Iota impact">
          <div><strong>30<span>%</span></strong><p>average energy savings</p></div>
          <div><strong>25<span>yr</span></strong><p>performance warranty</p></div>
          <div><strong>4.9<span>/5</span></strong><p>homeowner rating</p></div>
        </div>
      </section>

      <section className="feature" id="process">
        <div className="feature-visual"><div className="panel panel-one" /><div className="panel panel-two" /><div className="feature-sun" /></div>
        <div className="feature-copy">
          <p className="eyebrow"><i />The Iota way</p>
          <h2>Smart solar.<br /><em>Simply done.</em></h2>
          <ol>
            <li><span>01</span><div><h3>See your potential</h3><p>A clear, no-pressure view of your home’s solar opportunity.</p></div></li>
            <li><span>02</span><div><h3>Design around your life</h3><p>A system tailored to your roof, routines, and future plans.</p></div></li>
            <li><span>03</span><div><h3>Enjoy the lightness</h3><p>Expert installation, ongoing insight, and energy that works quietly.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="quote" id="stories">
        <p className="eyebrow dark"><i />Homes in their element</p>
        <blockquote>“Iota made a complex decision feel completely natural. Now every sunny day feels like a little win.”</blockquote>
        <p className="attribution">MAYA &amp; ELIAS — IOTA HOMEOWNERS</p>
      </section>

      <section className="contact" id="consultation">
        <p className="eyebrow"><i />A brighter next step</p>
        <h2>Your home has<br />a <em>sunny side.</em></h2>
        <p>Tell us a little about it. Your first Iota consultation is always on us.</p>
        <a className="button button-light" href="mailto:hello@iota.energy?subject=Solar%20consultation">Start a conversation <Arrow /></a>
      </section>

      <footer><a className="brand" href="#home">iota<span>.</span></a><span>© 2026 Iota Energy</span><span>Made for a brighter everyday</span></footer>
    </main>
  );
}
