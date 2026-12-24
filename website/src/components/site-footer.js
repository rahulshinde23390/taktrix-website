class TaktrixFooter extends HTMLElement {
  connectedCallback() {
    const year = new Date().getFullYear();
    this.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="./index.html" class="brand" style="margin-bottom: 14px;">
                <img src="./public/logo.svg" alt="Taktrix Systems Logo" class="brand__logo" width="42" height="42" />
                <span class="brand__text">
                  <span class="brand__name" style="color: #fff;">Taktrix Systems</span>
                  <span class="brand__tagline" style="color: #94a3b8;">Engineered for Every Cycle</span>
                </span>
              </a>
              <p style="font-size: 0.9rem; color: #94a3b8; max-width: 320px;">
                Practical digital manufacturing software for small and medium-sized factories across Pune, Pimpri-Chinchwad, Chakan, and Maharashtra MIDC hubs.
              </p>
            </div>

            <div>
              <h4>Company</h4>
              <ul class="footer-links">
                <li><a href="./index.html">Home</a></li>
                <li><a href="./about.html">About Us</a></li>
                <li><a href="./why-us.html">Why Choose Us</a></li>
                <li><a href="./industries.html">Industries Served</a></li>
                <li><a href="./contact.html">Contact &amp; Enquiry</a></li>
              </ul>
            </div>

            <div>
              <h4>Solutions</h4>
              <ul class="footer-links">
                <li><a href="./solutions.html#taktrix-pulse">Taktrix Pulse (Live)</a></li>
                <li><a href="./solutions.html#custom-development">Custom Software &amp; Hosting</a></li>
                <li><a href="./solutions.html#job-work">Job-Work (Proposed)</a></li>
                <li><a href="./solutions.html#paperless">Paperless Ops (Proposed)</a></li>
                <li><a href="./solutions.html#material-tracking">Material Tracking (Proposed)</a></li>
                <li><a href="./solutions.html#workflow-automation">Workflow &amp; MIS (Proposed)</a></li>
              </ul>
            </div>

            <div>
              <h4>Pune &amp; Maharashtra</h4>
              <ul class="footer-links">
                <li>Office: Wakad / Hinjewadi Phase 1 Road, Pune 411057, Maharashtra</li>
                <li><a href="tel:+919823000000">Phone: +91 98230 00000</a></li>
                <li><a href="mailto:hello@taktrixsystems.com">Email: hello@taktrixsystems.com</a></li>
                <li>Hours: Mon–Sat, 9:30 AM – 6:30 PM IST</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${year} Taktrix Systems. Engineered for Every Cycle.</span>
            <span>Built for Indian SME Manufacturing &bull; Pune, Maharashtra</span>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('taktrix-footer', TaktrixFooter);
