# Contact form Worker

This Worker sends messages from the portfolio contact form to `dev.blankeistein@gmail.com` using Cloudflare Email Service.

## Deploy

1. In Cloudflare, ensure `blankeistein.dev` uses Cloudflare DNS.
2. Open **Compute & AI → Email Service → Email Sending**, onboard `blankeistein.dev`, and complete the SPF/DKIM setup.
3. Create a Turnstile widget for `blankeistein.dev`. Put its site key in the portfolio root's `.env` file as `VITE_TURNSTILE_SITE_KEY=...`.
4. From this `worker` directory, run `npx wrangler login`, then run `npx wrangler secret put TURNSTILE_SECRET_KEY` and paste the widget's secret key when prompted.
5. Deploy with `npx wrangler deploy`.
6. In the Worker dashboard, add the route `blankeistein.dev/api/contact` to this Worker.

The portfolio sends form data to `/api/contact`, so no frontend environment variable is needed after the route is active.
