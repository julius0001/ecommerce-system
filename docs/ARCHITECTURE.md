# Architecture

## System overview

Mj-Store is a client/server application. The React single-page application communicates with a Django REST Framework API over HTTP. The API reads and writes PostgreSQL data and delegates product-image storage to Cloudinary.

```text
Browser
  |
  | React SPA (Vite build, deployed on Vercel)
  | Axios API client
  v
Django REST Framework API (Gunicorn, deployed on Render)
  |                 |
  |                 +---- Cloudinary (product image storage)
  |
  +---- PostgreSQL (Neon)
```

## Main backend apps

| Django app | Responsibility |
|---|---|
| `users` | Custom user model, registration, login URLs, profile endpoint |
| `products` | Product model, catalogue API, staff write permission, shopping assistant |
| `cart` | One cart per user and cart items |
| `orders` | Checkout, order snapshots, order history, simulated payment |
| `payments` | `Payment` model exists; no payment URLs are included in the root URL configuration |

`config` contains settings and root URL routing. `storage_backends` contains the Cloudinary storage adapter.

## Frontend organization

- `src/pages/` contains route-level screens.
- `src/components/` contains shared UI and route guards.
- `src/context/AuthContext.jsx` owns client authentication state.
- `src/api/` contains API functions grouped by domain.
- `src/api/axios.js` configures the API base URL, bearer-token injection, and refresh/retry behavior.

## Request flow examples

### Catalogue browsing

1. A page calls a function from `src/api/products.js`.
2. The shared Axios client sends a request to `/api/products/`.
3. DRF applies product permissions, filtering, search, ordering, and pagination.
4. The product serializer returns product fields and image URL.
5. The frontend renders the returned catalogue data.

### Checkout

1. The authenticated customer initiates checkout from the cart page.
2. `POST /api/orders/checkout/` validates the cart and available stock.
3. The backend creates an order and order-item snapshots inside a database transaction.
4. Product stock is reduced and cart items are deleted.
5. The frontend navigates to `/orders/:id`.

### Demo payment

1. The customer opens an order and triggers the payment action.
2. `POST /api/orders/<id>/pay/` checks that the order belongs to the current user and is not already marked paid.
3. The endpoint sets `payment_status=paid`, `status=processing`, and `paid_at`.
4. No payment provider is called and no money is transferred.

## Data and media

- PostgreSQL stores users, products, carts, cart items, orders, and order items.
- Product image uploads are handled by a custom Django `Storage` implementation that uploads images to Cloudinary.
- Cloudinary URLs are returned through the product image field and used by the frontend.
- WhiteNoise serves collected Django static files.

## Design constraints and risks

- JWT tokens are stored in `localStorage`; XSS prevention is important.
- The checkout view is decorated with `transaction.atomic`, but stock is checked with ordinary reads rather than explicit row locking. Concurrent checkouts for the same stock should be tested before treating inventory handling as production-hardened.
- The demo payment endpoint marks payment as successful based on the request alone. It must not be exposed as a real payment mechanism.
- The shopping assistant is deterministic keyword matching, so it can miss synonyms or complex natural-language requests.
