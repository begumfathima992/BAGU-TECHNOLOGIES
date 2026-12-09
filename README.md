# Codexa

Company website for Codexa Technologies, built with React, Vite, React Router and Framer Motion, plus an Express API for the contact form.

## Local setup

Requires Node.js 20+ and npm.

```sh
npm install
npm install --prefix client
npm install --prefix server
cp .env.example server/.env
cp client/.env.example client/.env
```

Set the SMTP credentials and destination inbox in `server/.env`, then run:

```sh
npm run dev
```

Frontend: `http://localhost:5173`; API: `http://localhost:5000`. The client reads `VITE_API_URL` from `client/.env`; Vite proxies `/api` requests to port `5000` when the variable is unset. Without SMTP configuration, the API responds to contact submissions with a clear `503`.

> On macOS, AirPlay Receiver uses port 5000. If the API fails to start locally, set `PORT=5055` in `server/.env` and update the proxy in `client/vite.config.js` (or turn off AirPlay Receiver in System Settings).

Create a production client bundle with `npm run build`; start the API with `npm start --prefix server`.

## Deploy to Render

Deploy separate services.

### Static site
- Root directory: `client`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Add a rewrite `/*` → `/index.html` with status `200` for React Router routes.
- `client/vercel.json` and `client/public/_redirects` include SPA rewrites for direct route loads and refreshes.
- Set `VITE_API_URL` to the web service URL plus `/api`, e.g. `https://your-api.onrender.com/api`.

### Web service
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Set `CLIENT_URL` to the deployed static site origin (comma-separate several, e.g. the Render URL and your custom domain), and configure the SMTP/contact values from `.env.example`.
- Render supplies `PORT`. Never commit SMTP secrets.

`POST /api/contact` validates contact submissions, limits each IP to five requests per 15 minutes, and sends email through Nodemailer. It accepts `name`, `email`, `phone`, `service` and `message`, with optional `type`, `businessName`, `website` and a `companyWebsite` honeypot field.

## Editing content

All editable content lives in `client/src/data/`:

| What | File |
|---|---|
| Company name, address, phone, email, company number, social links, site URL, trust-bar stats | `site.js` |
| The six services (cards, Services page, service detail pages) | `services.js` |
| Portfolio projects (add `image` for a real screenshot, `featured: true` to show on the home page) | `projects.js` |
| Testimonials (section stays hidden until you add one) | `testimonials.js` |
| "How we work" steps and "Why choose us" points | `content.js` |
| Ready-made products | `products.js` |
| Industries | `industries.js` |

Empty phone, email, company number and social fields are hidden on the site until filled in.

Brand colours, fonts, spacing and shadows are CSS variables at the top of `client/src/styles.css`. The technologies row is defined at the top of `client/src/components/sections/TechStack.jsx`.

When the live domain is confirmed, update `siteUrl` in `site.js` and the domain in `client/index.html`, `client/public/robots.txt` and `client/public/sitemap.xml`.

Privacy, cookie and terms pages are general templates, not legal advice; arrange a legal review before relying on them.
