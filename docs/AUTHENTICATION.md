# Authentication and permissions

## JWT flow

1. The user submits username/password to `POST /api/auth/login/`.
2. Simple JWT returns an access token and refresh token.
3. The frontend stores both tokens in `localStorage` under `access` and `refresh`.
4. Axios attaches `Authorization: Bearer <access>` to API requests.
5. When a request returns HTTP 401, the Axios response interceptor attempts one refresh request at `/api/auth/token/refresh/`.
6. If refresh succeeds, the original request is retried with the new access token.
7. If refresh is missing or fails, both tokens are cleared and the browser is redirected to `/login`.

Configured token lifetimes:
- Access token: 60 minutes.
- Refresh token: 7 days.

## Registration and profile

Registration uses Django's `create_user`, so passwords are hashed by Django. Password confirmation must match and the submitted password must be at least eight characters.

The profile endpoint requires authentication. The serializer permits updates to the profile fields it exposes except for `id`, `username`, `email`, and `is_staff`, which are read-only.

## Authorization

| Resource/action | Rule |
|---|---|
| Read product catalogue | Public |
| Create/update/delete products | Authenticated staff only |
| Shopping assistant | Public |
| Cart operations | Authenticated user; data scoped to own cart |
| Order history/detail | Authenticated user; data scoped to own orders |
| Checkout | Authenticated user |
| Demo payment | Authenticated user; order must belong to that user |
| Profile | Authenticated user |
| Staff product screen | Frontend checks profile `is_staff`; backend also enforces staff permission for product writes |

## Security considerations

- `localStorage` tokens can be accessed by JavaScript in the page. An XSS issue could expose them.
- Do not trust frontend route guards as the sole security boundary; backend permissions and ownership checks are authoritative.
- Do not expose demo payment as a real payment workflow.
- Keep `DEBUG=False` and use strong secret values in deployed environments.
