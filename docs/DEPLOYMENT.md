# Deployment

This section records the deployment arrangement used for the current project. Confirm environment values in the hosting dashboards before changing production configuration.

## Current hosting layout

| Component | Hosting | Role |
|---|---|---|
| Frontend | Vercel | React/Vite static application |
| Backend | Render | Django API served by Gunicorn |
| Database | Neon PostgreSQL | Persistent relational database |
| Product images | Cloudinary | Uploaded image storage |

Live frontend: https://ecommerce-system-alpha.vercel.app/  
Backend host: `https://ecommerce-system-3ocw.onrender.com`  
API root: `https://ecommerce-system-3ocw.onrender.com/api/`

The Render service is on the free tier. It may sleep after inactivity, so the first request after a period without traffic can take longer while the service wakes.

## Render backend

The Render service uses `backend` as its root directory.

Build command:

```bash
pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate
```

Start command:

```bash
gunicorn config.wsgi:application
```

Configure the backend environment variables described in [Environment configuration](ENVIRONMENT.md). Production values should include:
- `DEBUG=False`
- A strong unique `SECRET_KEY`
- The Render hostname in `ALLOWED_HOSTS`
- Neon PostgreSQL connection values
- Cloudinary credentials
- The deployed Vercel origin in `CORS_ALLOWED_ORIGINS`

## Vercel frontend

The Vercel project uses `frontend` as its root directory.

Typical settings:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable `VITE_API_BASE_URL=https://ecommerce-system-3ocw.onrender.com/api`

`frontend/vercel.json` rewrites application paths to `/`, allowing React Router to handle client-side routes after direct navigation or refresh.

## Database and media

- Neon PostgreSQL hosts the application database.
- The deployed database is configured to require SSL.
- Cloudinary stores product images through the custom Django storage backend.
- Do not place database passwords or Cloudinary secrets in frontend environment variables.

## Deployment verification checklist

1. Confirm Render build and start commands.
2. Confirm all backend environment variables are set without exposing them in logs or source control.
3. Confirm migrations complete successfully.
4. Confirm the backend API responds at `/api/products/`.
5. Confirm Vercel has the correct `VITE_API_BASE_URL`.
6. Confirm the deployed frontend origin is allowed by backend CORS.
7. Confirm product images load from Cloudinary.
8. Test registration, login, cart, checkout, order history, and demo payment using test accounts.
9. Verify staff-only product writes are rejected for ordinary customer accounts.
