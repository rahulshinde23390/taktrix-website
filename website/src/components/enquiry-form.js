/**
 * Form submission configuration.
 * To enable direct email delivery without a backend:
 * 1. Get a free access key at https://web3forms.com (free tier: 250 submissions/month)
 * 2. Set endpoint to 'https://api.web3forms.com/submit' and accessKey to your key.
 * Or use Formspree: set endpoint to 'https://formspree.io/f/YOUR_FORM_ID'.
 */
const FORM_CONFIG = {
  endpoint: '',
  accessKey: '',
  fallbackEmail: 'hello@taktrixsystems.com',
  whatsappNumber: '919823000000',
};

const VALIDATORS = {
  fullName: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name.'),
  companyName: (v) => (v.trim().length >= 2 ? '' : 'Please enter your company or factory name.'),
  phone: (v) => {
    const digits = v.replace(/[\s\-+()]/g, '');
    return /^(91)?[6-9]\d{9}$/.test(digits)
      ? ''
      : 'Please enter a valid 10-digit Indian mobile number.';
  },
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
  businessType: (v) => (v ? '' : 'Please select your industry / business type.'),
  requestType: (v) => (v ? '' : 'Please select your preferred meeting or enquiry type.'),
};

class TaktrixEnquiryForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <form id="taktrix-enquiry-form" novalidate>
        <!-- Anti-spam honeypot -->
        <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display: none;" />

        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="fullName">Full Name <span>*</span></label>
            <input class="form-control" id="fullName" name="fullName" type="text" placeholder="e.g., Rajesh Kulkarni" required autocomplete="name" />
            <span class="form-error" data-error-for="fullName"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="companyName">Company / Factory Name <span>*</span></label>
            <input class="form-control" id="companyName" name="companyName" type="text" placeholder="e.g., Precision Auto Components Pvt. Ltd." required autocomplete="organization" />
            <span class="form-error" data-error-for="companyName"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="phone">Phone / WhatsApp Number <span>*</span></label>
            <input class="form-control" id="phone" name="phone" type="tel" placeholder="e.g., +91 98230 12345" required autocomplete="tel" />
            <span class="form-error" data-error-for="phone"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="email">Work Email <span>*</span></label>
            <input class="form-control" id="email" name="email" type="email" placeholder="e.g., rajesh@company.com" required autocomplete="email" />
            <span class="form-error" data-error-for="email"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="location">Plant Location / MIDC</label>
            <select class="form-control" id="location" name="location">
              <option value="Pimpri-Chinchwad / Bhosari MIDC">Pimpri-Chinchwad / Bhosari MIDC</option>
              <option value="Chakan MIDC">Chakan MIDC</option>
              <option value="Talegaon MIDC">Talegaon MIDC</option>
              <option value="Ranjangaon / Shirur MIDC">Ranjangaon / Shirur MIDC</option>
              <option value="Pune City / Hadapsar / Pirangut">Pune City / Hadapsar / Pirangut</option>
              <option value="Chhatrapati Sambhajinagar (Aurangabad)">Chhatrapati Sambhajinagar (Aurangabad)</option>
              <option value="Nashik / Satpur / Ambad MIDC">Nashik / Satpur / Ambad MIDC</option>
              <option value="Kolhapur / Sangli / Satara">Kolhapur / Sangli / Satara</option>
              <option value="Other Maharashtra / India">Other Maharashtra / India</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="businessType">Business Type / Industry <span>*</span></label>
            <select class="form-control" id="businessType" name="businessType" required>
              <option value="">Select industry...</option>
              <option value="Auto Components & Ancillaries">Auto Components &amp; Ancillaries</option>
              <option value="Precision CNC & Job-Work">Precision CNC &amp; Job-Work</option>
              <option value="Sheet Metal, Fabrication & Stamping">Sheet Metal, Fabrication &amp; Stamping</option>
              <option value="Electrical & Electronics Assembly">Electrical &amp; Electronics Assembly</option>
              <option value="Plastics, Packaging & Moulding">Plastics, Packaging &amp; Moulding</option>
              <option value="Industrial Machinery & Valves">Industrial Machinery &amp; Valves</option>
              <option value="Other Manufacturing">Other Manufacturing</option>
            </select>
            <span class="form-error" data-error-for="businessType"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="requiredSolution">Primary Solution Needed</label>
            <select class="form-control" id="requiredSolution" name="requiredSolution">
              <option value="Taktrix Pulse (Live Shift &amp; Production Tracking)">Taktrix Pulse (Live Shift &amp; KPI Platform)</option>
              <option value="Custom Software Development &amp; Hosting">Custom Software Development &amp; Hosting</option>
              <option value="Job-Work Management (Custom Build)">Job-Work Management (Custom Build)</option>
              <option value="Paperless Operations (Custom Build)">Paperless Operations (Custom Build)</option>
              <option value="Inward / Outward Material Tracking (Custom Build)">Inward / Outward Material Tracking (Custom Build)</option>
              <option value="Workflow Automation &amp; MIS (Custom Build)">Workflow Automation &amp; MIS (Custom Build)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="requestType">Request Type <span>*</span></label>
            <select class="form-control" id="requestType" name="requestType" required>
              <option value="">Select request type...</option>
              <option value="Book Live Product Demo">Book a 30-Min Live Demo (Online)</option>
              <option value="On-Site Plant Assessment (Pune/MH)">Request On-Site Plant Assessment (Pune / MH)</option>
              <option value="Pricing & Proposal">Get Implementation Quote / Proposal</option>
              <option value="Custom Software Discussion">Discuss Custom Manufacturing Workflow</option>
            </select>
            <span class="form-error" data-error-for="requestType"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="preferredDate">Preferred Meeting Date (Optional)</label>
            <input class="form-control" id="preferredDate" name="preferredDate" type="date" />
          </div>

          <div class="form-group">
            <label class="form-label" for="teamSize">Approximate Shopfloor Size</label>
            <select class="form-control" id="teamSize" name="teamSize">
              <option value="Under 25 employees">Under 25 employees</option>
              <option value="25 - 100 employees">25 – 100 employees</option>
              <option value="100 - 250 employees">100 – 250 employees</option>
              <option value="250+ employees">250+ employees</option>
            </select>
          </div>

          <div class="form-group form-group--full">
            <label class="form-label" for="message">Current Operational Challenges or Notes</label>
            <textarea class="form-control" id="message" name="message" rows="4" placeholder="Tell us about your current production tracking, job-work challans, inventory, or reporting pain points..."></textarea>
          </div>
        </div>

        <div style="margin-top: 20px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px;">
          <button type="submit" class="btn btn--primary btn--lg" id="enquiry-submit-btn">
            Submit Enquiry &amp; Request Meeting
          </button>
          <span style="font-size: 0.85rem; color: var(--color-text-muted);">
            We respond within 4 business hours across Pune &amp; Maharashtra.
          </span>
        </div>

        <div id="enquiry-feedback" class="form-alert" role="status" aria-live="polite"></div>
      </form>
    `;

    const form = this.querySelector('#taktrix-enquiry-form');
    const feedback = this.querySelector('#enquiry-feedback');
    const submitBtn = this.querySelector('#enquiry-submit-btn');

    // Set min date to today
    const dateInput = this.querySelector('#preferredDate');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }

    // Pre-select solution if passed via query param (?solution=...)
    const params = new URLSearchParams(window.location.search);
    const solutionParam = params.get('solution');
    if (solutionParam) {
      const select = this.querySelector('#requiredSolution');
      if (select) {
        const match = Array.from(select.options).find((opt) =>
          opt.value.toLowerCase().includes(solutionParam.toLowerCase())
        );
        if (match) select.value = match.value;
      }
    }

    // Live field validation on blur
    Object.keys(VALIDATORS).forEach((field) => {
      const input = form.elements[field];
      if (!input) return;
      input.addEventListener('blur', () => this.validateField(form, field));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          this.validateField(form, field);
        }
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      feedback.className = 'form-alert';
      feedback.innerHTML = '';

      // Honeypot check
      if (form.elements.botcheck.checked) return;

      // Validate all required fields
      let isValid = true;
      Object.keys(VALIDATORS).forEach((field) => {
        if (!this.validateField(form, field)) isValid = false;
      });

      if (!isValid) {
        feedback.className = 'form-alert form-alert--error is-visible';
        feedback.textContent = 'Please fix the highlighted fields before submitting.';
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      delete data.botcheck;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      try {
        if (FORM_CONFIG.endpoint) {
          const payload = FORM_CONFIG.accessKey
            ? { access_key: FORM_CONFIG.accessKey, subject: `Taktrix Enquiry: ${data.companyName}`, ...data }
            : data;

          const res = await fetch(FORM_CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
          });

          if (!res.ok) throw new Error('Submission failed');
          this.showSuccess(feedback, data, false);
          form.reset();
        } else {
          // Local / static-ready fallback when no external endpoint is configured yet
          this.showSuccess(feedback, data, true);
          form.reset();
        }
      } catch {
        feedback.className = 'form-alert form-alert--error is-visible';
        feedback.innerHTML = `
          Could not reach the form server right now. Please email us directly at
          <a href="mailto:${FORM_CONFIG.fallbackEmail}" style="text-decoration: underline; font-weight: 600;">${FORM_CONFIG.fallbackEmail}</a>
          or call +91 98230 00000.
        `;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Enquiry & Request Meeting';
      }
    });
  }

  validateField(form, fieldName) {
    const input = form.elements[fieldName];
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    const message = VALIDATORS[fieldName](input.value);

    if (message) {
      input.classList.add('is-invalid');
      if (errorEl) errorEl.textContent = message;
      return false;
    }

    input.classList.remove('is-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  showSuccess(feedback, data, isFallbackMode) {
    const summaryText = `Hello Taktrix Systems,%0AName: ${encodeURIComponent(data.fullName)}%0ACompany: ${encodeURIComponent(data.companyName)}%0APhone: ${encodeURIComponent(data.phone)}%0ALocation: ${encodeURIComponent(data.location)}%0AIndustry: ${encodeURIComponent(data.businessType)}%0ASolution: ${encodeURIComponent(data.requiredSolution)}%0ARequest: ${encodeURIComponent(data.requestType)}%0ANotes: ${encodeURIComponent(data.message || 'N/A')}`;
    const mailtoHref = `mailto:${FORM_CONFIG.fallbackEmail}?subject=${encodeURIComponent(`Enquiry from ${data.companyName} (${data.requestType})`)}&body=${summaryText}`;
    const whatsappHref = `https://wa.me/${FORM_CONFIG.whatsappNumber}?text=${summaryText}`;

    feedback.className = 'form-alert form-alert--success is-visible';
    feedback.innerHTML = `
      <strong>Thank you, ${this.escapeHtml(data.fullName)}!</strong> Your enquiry for <strong>${this.escapeHtml(data.companyName)}</strong> has been validated and prepared.
      ${
        isFallbackMode
          ? `<div style="margin-top: 10px; font-size: 0.875rem;">
              Choose an instant channel below to send your enquiry directly to our Pune team:
              <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px;">
                <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Send via WhatsApp</a>
                <a href="${mailtoHref}" class="btn btn--secondary btn--sm">Send via Email App</a>
              </div>
            </div>`
          : `<p style="margin: 6px 0 0;">Our Pune manufacturing solutions team will contact you at ${this.escapeHtml(data.phone)} within 4 business hours.</p>`
      }
    `;
  }

  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
}

customElements.define('taktrix-enquiry-form', TaktrixEnquiryForm);
