class TaktrixCtaBanner extends HTMLElement {
  connectedCallback() {
    const title =
      this.getAttribute('title') || 'Ready to Eliminate Paperwork and Track Every Cycle?';
    const subtitle =
      this.getAttribute('subtitle') ||
      'Book a 30-minute live demo or an on-site plant assessment at your factory in Pune or across Maharashtra.';

    this.innerHTML = `
      <section class="section section--dark">
        <div class="container" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 28px;">
          <div style="max-width: 660px;">
            <span class="badge badge--dark" style="margin-bottom: 14px;">Zero-Obligation Plant Assessment</span>
            <h2 style="margin-bottom: 10px;">${title}</h2>
            <p style="margin-bottom: 0;">${subtitle}</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 14px;">
            <a href="./contact.html#enquiry" class="btn btn--primary btn--lg">Schedule a Meeting</a>
            <a href="./solutions.html" class="btn btn--outline-light btn--lg">Explore Solutions</a>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('taktrix-cta-banner', TaktrixCtaBanner);
