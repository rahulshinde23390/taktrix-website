const NAV_ITEMS = [
  { href: './index.html', label: 'Home', key: 'home' },
  { href: './about.html', label: 'About Us', key: 'about' },
  { href: './solutions.html', label: 'Solutions', key: 'solutions' },
  { href: './industries.html', label: 'Industries', key: 'industries' },
  { href: './why-us.html', label: 'Why Us', key: 'why-us' },
  { href: './contact.html', label: 'Contact', key: 'contact' },
];

class TaktrixHeader extends HTMLElement {
  connectedCallback() {
    const active = this.getAttribute('active') || 'home';
    const navLinks = NAV_ITEMS.map(
      (item) =>
        `<a href="${item.href}" class="site-nav__link ${active === item.key ? 'is-active' : ''}">${item.label}</a>`
    ).join('');

    this.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <header class="site-header">
        <div class="container site-header__inner">
          <a href="./index.html" class="brand" aria-label="Taktrix Systems Home">
            <img src="./public/logo.svg" alt="Taktrix Systems Logo" class="brand__logo" width="42" height="42" />
            <span class="brand__text">
              <span class="brand__name">Taktrix Systems</span>
              <span class="brand__tagline">Engineered for Every Cycle</span>
            </span>
          </a>

          <nav class="site-nav" aria-label="Primary Navigation">
            ${navLinks}
          </nav>

          <div class="site-header__cta">
            <a href="./contact.html#enquiry" class="btn btn--primary btn--sm">Book Free Demo</a>
            <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="mobile-nav-drawer" aria-label="Toggle navigation menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-nav-drawer" class="mobile-drawer" aria-label="Mobile Navigation">
        ${navLinks}
        <a href="./contact.html#enquiry" class="btn btn--primary" style="margin-top: 8px;">Book Free Plant Assessment</a>
      </div>
    `;

    const toggle = this.querySelector('.nav-toggle');
    const drawer = this.querySelector('#mobile-nav-drawer');

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });
    }
  }
}

customElements.define('taktrix-header', TaktrixHeader);
