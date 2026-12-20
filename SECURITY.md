# Security Policy

## Supported versions

Only the latest version on the `main` branch receives security fixes.

## Reporting a vulnerability

Please **do not** open a public issue for security problems.

Report it privately through GitHub instead: go to the repository's **Security** tab and click **Report a vulnerability**. Include:

- a description of the issue and its impact,
- steps to reproduce or a proof of concept,
- the affected route, API or file if you know it.

You can expect an initial response within 7 days. Once the issue is confirmed, a fix will be prepared and released, and you will be credited unless you prefer to stay anonymous.

## Deployment checklist

If you run this project yourself:

- Set `AUTH_SECRET` and `INTERNAL_API_SECRET` to long random values and never reuse the examples from `.env.example`.
- Do not load the demo seed data (`npm run db:seed`) in production.
- Serve the app over HTTPS so the session cookie is protected in transit.
