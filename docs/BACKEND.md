# Backend

## Stack and applications

The backend uses Django 6.1, Django REST Framework, Simple JWT, PostgreSQL, `django-cors-headers`, `django-filter`, WhiteNoise, Gunicorn, and Cloudinary.

| App/module | Responsibility |
|---|---|
| `config` | Settings, root URL routing, WSGI and ASGI |
| `users` | Custom user model, registration, profile |
| `products` | Product model, serializers, viewset, catalogue assistant |
| `cart` | Cart and CartItem models and API views |
| `orders` | Order and OrderItem models, checkout and demo payment |
| `payments` | Payment model; no URL patterns are wired into `config.urls` |
| `storage_backends` | Cloudinary-backed Django media storage |

## Key settings

- Custom user model: `users.User`.
- Database engine: PostgreSQL, configured with `DB_*` variables.
- Database SSL mode defaults to `require`.
- Time zone: `Africa/Nairobi`.
- DRF authentication: JWT.
- Default DRF permission: `IsAuthenticatedOrReadOnly`.
- Pagination: page-number pagination, 12 records per page.
- Static files: WhiteNoise compressed manifest storage.
- Media files: custom Cloudinary storage.
- CORS origins: `CORS_ALLOWED_ORIGINS`.
- `DEBUG` defaults to false; secure SSL redirect and secure session/CSRF cookies are enabled when debug is false.

## Product API

`ProductViewSet` is a DRF `ModelViewSet`. Read operations are public. The `IsAdminOrReadOnly` permission allows writes only to authenticated staff users.

Search fields are `name` and `description`. Ordering fields are `name`, `price`, and `created_at`. The custom queryset also supports:
- `in_stock=true`
- `category=<category>`, matched against category or product name.

Product image validation allows JPEG, PNG, and WebP files no larger than 5 MB.

## Cart API

All cart views require authentication. Each user has one cart. The API checks quantity values and stock when adding/updating items, and scopes update/delete lookups to the current user's cart.

## Order API

All order views require authentication. History and detail lookups are scoped to the current user. Checkout uses `transaction.atomic`, creates order-item snapshots, deducts inventory, and clears cart items. Payment is simulated in the order app.

## Shopping assistant

`ShoppingAssistantView` is public (`AllowAny`). It validates a question up to 500 characters and uses a deterministic keyword/regex routine to select catalogue products. It returns a response string and serialized products.

## Media storage

`CloudinaryMediaStorage` uploads files with unique public IDs and returns secure Cloudinary URLs. Its `_open` method intentionally raises `NotImplementedError`; files are expected to be read from their URLs. The storage adapter uses Cloudinary's upload and destroy APIs.

## Known implementation gaps

- `payments` has a model but no active API view or URL registration.
- The `MAILERS` object in settings is not Django's standard `EMAIL_BACKEND` setting. No application-level email send calls were found in the inspected source.
- Cart, order, and payment test modules are placeholders.
- The order stock check is transactional but does not use explicit row-level locking for concurrent purchase protection.
