# Taktrix Systems Website — Deployment, DNS & Lead Generation Guide

This static website is built with standard HTML, modular CSS, and native ES Module Web Components (`<taktrix-header>`, `<taktrix-footer>`, `<taktrix-cta-banner>`, `<taktrix-enquiry-form>`). It works **out-of-the-box** as pure static files and also supports an optional **Vite** production build (`npm install && npm run build`) for asset bundling and minification.

---

## 1. Recommended Free / Low-Cost Static Hosting Platforms

| Platform | Free Tier Highlights | Best For |
| :--- | :--- | :--- |
| **Cloudflare Pages** *(Recommended)* | Unlimited bandwidth, global CDN (including Mumbai/Chennai edge nodes), free SSL, custom domains | Fastest load speeds across Pune & Maharashtra with zero bandwidth limits |
| **Netlify** | 100 GB bandwidth/mo, continuous Git deploys, free SSL, built-in form handling option | Quick GitHub/GitLab auto-deployments |
| **Vercel** | 100 GB bandwidth/mo, automatic preview URLs, free SSL | Fast Git-based CI/CD |
| **GitHub Pages** | Free for public/repo sites, simple DNS setup | Zero-cost static hosting directly from GitHub |

### Deploying on Cloudflare Pages (Recommended)
1. Push this repository to GitHub or GitLab.
2. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Configure the build settings:
   - **Root directory:** `website`
   - **Build command:** `npm run build` *(or leave empty if deploying raw files without Vite)*
   - **Build output directory:** `dist` *(or `.` if deploying without a build step)*
4. Click **Save and Deploy**. Your site will be live on a `*.pages.dev` URL within ~30 seconds.

> **Note on `robots.txt` and `sitemap.xml`:** If you deploy *without* running `vite build`, copy `public/robots.txt`, `public/sitemap.xml`, and `public/favicon.svg` to the root of `website/` (or adjust their paths) so they are served at `/robots.txt` and `/sitemap.xml`. When using `vite build`, Vite automatically copies `public/*` into `dist/`.

---

## 2. Custom Domain & DNS Configuration

Once you purchase a domain (e.g., `taktrixsystems.com` or `taktrixsystems.in` via Cloudflare Registrar, Namecheap, or GoDaddy):

1. In your hosting dashboard (e.g., Cloudflare Pages → **Custom domains** → **Set up a custom domain**), enter `taktrixsystems.com` and `www.taktrixsystems.com`.
2. Add the DNS records at your registrar:
   - **Apex / Root domain (`@`):** Add a `CNAME` record pointing `@` → `your-project.pages.dev` *(Cloudflare supports CNAME flattening; on other DNS providers like Netlify/Vercel, use their `A` record IP such as `75.2.60.5` or `76.76.21.21`)*.
   - **`www` subdomain:** Add a `CNAME` record pointing `www` → `your-project.pages.dev`.
3. Enable **Always Use HTTPS** and **Auto Minify / Brotli** in SSL/TLS settings.
4. Set a redirect rule so `www.taktrixsystems.com` redirects (`301`) to `https://taktrixsystems.com` (matching the `<link rel="canonical">` tags).
5. Update `https://taktrixsystems.com` in `public/sitemap.xml`, `public/robots.txt`, and the `<link rel="canonical">` / JSON-LD tags if you choose a different domain (such as `.in`).

---

## 3. Activating Automatic Enquiry Form Delivery

Currently, `src/components/enquiry-form.js` validates all inputs and prepares instant **WhatsApp** and **Email (`mailto:`)** submission links if no external form endpoint is configured.

To receive form submissions **automatically via email** without building a backend:

1. Create a free account at **[Web3Forms](https://web3forms.com/)** (250 free submissions/month) and generate an Access Key for `hello@taktrixsystems.com`.
2. Open `website/src/components/enquiry-form.js` and update `FORM_CONFIG`:
   ```js
   const FORM_CONFIG = {
     endpoint: 'https://api.web3forms.com/submit',
     accessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
     fallbackEmail: 'hello@taktrixsystems.com',
     whatsappNumber: '919823000000', // Replace with your business WhatsApp number
   };
   ```
3. Also update the placeholder phone number (`+91 98230 00000`), office address, and email in:
   - `src/components/site-footer.js`
   - `contact.html`
   - `index.html` (JSON-LD `LocalBusiness` schema)

---

## 4. Google Indexing & Search Console Checklist

1. Verify your domain in **[Google Search Console](https://search.google.com/search-console)** using DNS TXT verification.
2. Submit your sitemap URL: `https://taktrixsystems.com/sitemap.xml`.
3. Use **URL Inspection** to request indexing for `/`, `/solutions.html`, `/industries.html`, and `/contact.html`.
4. Create a **[Google Business Profile](https://www.google.com/business/)** for *Taktrix Systems* in Pune (category: *Software Company*). This is critical for local searches like *"manufacturing software Pune"* or *"job work software Chakan MIDC"*.

---

## 5. Recommendations to Improve Engagement & Lead Generation

1. **Offer a "Free 1-Page Plant Bottleneck Audit" Lead Magnet:** SME owners in Pimpri-Chinchwad and Chakan respond strongly to tangible, low-friction offers—such as a 30-minute on-site audit of their job-work challans or paper route cards.
2. **Add Real Product Screenshots & Short 60-Second Loom/Demo Clips:** Replace or supplement the live dashboard preview on the Home page with 2–3 real screenshots of your Production Tracking and Job-Work Challan screens once ready.
3. **Publish 2–3 Pune MIDC Case Studies:** Even short 150-word before/after stories (e.g., *"How a 40-person CNC unit in Bhosari cut job-work reconciliation time from 4 hours/week to 10 minutes"*) dramatically increase conversion rates.
4. **Use WhatsApp Business Quick Replies:** Since manufacturing supervisors and owners heavily prefer WhatsApp, connect the WhatsApp CTA to a WhatsApp Business number with an automated greeting asking for their plant location and primary bottleneck.
5. **Add a Simple ROI / Time-Saved Calculator:** A lightweight interactive calculator on `solutions.html` (e.g., *"How many hours/week does your team spend compiling Excel production & job-work reports?"*) increases time-on-page and enquiry submissions.
6. **Track Conversions Privacy-First:** Add **Cloudflare Web Analytics** (free, cookie-free, zero performance impact) to monitor which MIDC keywords and pages drive the most `contact.html` visits.
