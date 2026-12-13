# Environment configuration

Copy the root `.env.example` to `.env` for local backend development. The root `.gitignore` excludes `.env` and other `.env.*` files while explicitly allowing `.env.example`.

Never commit real secrets. Use the hosting provider's environment-variable settings for production.

## Backend variables

| Variable | Required/default | Purpose |
|---|---|---|
| `DEBUG` | Defaults to `False` | Enables/disables Django debug mode |
| `SECRET_KEY` | Required | Django secret key |
| `DB_NAME` | Required | PostgreSQL database name |
| `DB_USER` | Required | PostgreSQL username |
| `DB_PASSWORD` | Required | PostgreSQL password |
| `DB_HOST` | Required | PostgreSQL host |
| `DB_PORT` | Required | PostgreSQL port |
| `DB_SSLMODE` | Defaults to `require` | PostgreSQL SSL mode |
| `ALLOWED_HOSTS` | Defaults to `localhost,127.0.0.1` | Comma-separated Django host allowlist |
| `CORS_ALLOWED_ORIGINS` | Defaults to `http://localhost:5173` | Comma-separated allowed browser origins |
| `CLOUDINARY_CLOUD_NAME` | Required by current settings | Cloudinary account cloud name |
| `CLOUDINARY_API_KEY` | Required by current settings | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Required by current settings | Cloudinary API secret |

The Cloudinary configuration is initialized directly in `settings.py`, so all three Cloudinary values must be available when Django settings load.

## Frontend variable

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | API base URL including `/api`; defaults to `http://127.0.0.1:8000/api` |

Example local frontend `.env` value:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Example production frontend value:

```env
VITE_API_BASE_URL=https://your-backend-host.example/api
```

Vite exposes variables prefixed with `VITE_` to browser-side code. Do not put database passwords, Django secret keys, or Cloudinary API secrets in frontend variables.

## Example file

The committed `.env.example` contains placeholder values only. Replace them in a private local `.env` file; do not replace the placeholders in the committed template with real credentials.

## Email configuration note

The current settings file defines a `MAILERS` dictionary using `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, and `EMAIL_USE_TLS`. Django's standard email configuration uses `EMAIL_BACKEND`, and the inspected application code contains no email-sending calls. Email delivery is therefore not documented as an active feature.
