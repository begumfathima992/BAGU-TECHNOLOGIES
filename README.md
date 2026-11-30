# Bagu Technologies Limited

Responsive company website built with React, Vite, React Router and an Express contact API. The client includes data-driven service and industry pages, a project/product portfolio, an interactive website score tool and contact review forms.

## Local setup

Requires Node.js 20+ and npm.

```sh
npm install
npm install --prefix client
npm install --prefix server
cp .env.example server/.env
cp client/.env.example client/.env
```

Set SMTP credentials and the destination inbox in `server/.env`, then run:

```sh
npm run dev
```

Frontend: `http://localhost:5173`; API: `http://localhost:5000`. The client reads `VITE_API_URL` from `client/.env`; Vite proxies `/api` requests to port `5000` when the variable is unset. Without SMTP configuration, the API responds to contact submissions with a clear `503`.

Run either side independently with `npm run dev --prefix client` or `npm run dev --prefix server`. Create a production client bundle with `npm run build`; start the API with `npm start --prefix server`.

## Deploy to Render

Deploy separate services.

### Static site
- Root directory: `client`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Add a rewrite `/*` → `/index.html` with status `200` for React Router routes.
- `client/vercel.json` and `client/public/_redirects` include SPA rewrites for direct route loads and refreshes.
- Set `VITE_API_URL` to the web service URL plus `/api`, e.g. `https://bagu-api.onrender.com/api`.

### Web service
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Set `CLIENT_URL` to the deployed static site origin, and configure the SMTP/contact values from `.env.example`.
- Render supplies `PORT`. Never commit SMTP secrets.

`POST /api/contact` validates contact and website-review submissions, limits each IP to five requests per 15 minutes, and sends email through Nodemailer. The API accepts the existing `name`, `email`, `phone`, `service` and `message` fields, with optional `type`, `businessName`, `website` and `companyWebsite` honeypot fields. The in-memory limiter is per instance; use a shared store if a multi-instance deployment needs globally coordinated limits.

The client normalizes `VITE_API_URL` whether it is configured as the API origin or with a trailing `/api` path. During local development, leave it unset to use Vite's `/api` proxy.

## Editing content
- Project details and categories: `client/src/data/projects.js`
- Services: `client/src/data/services.js`
- Industries: `client/src/data/industries.js`
- Ready-made products: `client/src/data/products.js`
- Contact details, phone, email, WhatsApp, social links and company number: `client/src/data/site.js`
- Replace `client/public/images/founder.jpg` with the founder's approved portrait.
- Image source credits: `client/public/IMAGE_CREDITS.md`

Phone, email, WhatsApp, social links and company number are placeholders to confirm. Privacy and terms are starter templates, not legal advice; arrange legal review before launch.
