# API reference

All endpoints are under `/api/`. Unless stated otherwise, JSON is used for request/response bodies. Protected endpoints require:

```http
Authorization: Bearer <access_token>
```

## Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register/` | Public | Register a customer |
| POST | `/auth/login/` | Public | Obtain access and refresh JWTs |
| POST | `/auth/token/refresh/` | Public with refresh token | Obtain a new access token |
| GET | `/auth/profile/` | Authenticated | Read current profile |
| PATCH | `/auth/profile/` | Authenticated | Update allowed profile fields |

Registration body:

```json
{
  "username": "samplecustomer",
  "email": "customer@example.com",
  "first_name": "Sample",
  "last_name": "Customer",
  "password": "replace-this",
  "password_confirmation": "replace-this"
}
```

Login body:

```json
{
  "username": "samplecustomer",
  "password": "replace-this"
}
```

The profile serializer makes `id`, `username`, `email`, and `is_staff` read-only. First and last name can be updated.

## Products

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/products/` | Public | List products |
| POST | `/products/` | Staff | Create product |
| GET | `/products/<id>/` | Public | Retrieve product |
| PUT/PATCH | `/products/<id>/` | Staff | Update product |
| DELETE | `/products/<id>/` | Staff | Delete product |
| GET | `/products/categories/` | Public | Return category metadata/counts |

List query parameters:
- `search=<text>` searches name and description.
- `category=<name>` matches category or product name.
- `in_stock=true` returns products with stock greater than zero.
- `ordering=name`, `ordering=price`, `ordering=-price`, or `ordering=created_at`.
- `page=<number>` selects a page.

Default pagination is 12 products per page.

Product write requests may use JSON or multipart form data. Image uploads are limited to JPEG, PNG, or WebP and 5 MB.

## Shopping assistant

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/chat/` | Public | Ask a catalogue question |

Request:

```json
{
  "question": "Show me laptops under KSh 35000"
}
```

Response shape:

```json
{
  "response": "A text response based on catalogue matches.",
  "products": []
}
```

The `question` field is required and has a maximum length of 500 characters.

## Cart

All cart endpoints require authentication.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/cart/` | Get or create current user's cart |
| DELETE | `/cart/` | Clear current user's cart |
| POST | `/cart/items/` | Add a product |
| PATCH | `/cart/items/<item_id>/` | Update quantity |
| DELETE | `/cart/items/<item_id>/delete/` | Remove an item |

Add item body:

```json
{
  "product": 1,
  "quantity": 2
}
```

Update quantity body:

```json
{
  "quantity": 3
}
```

Quantity must be a positive integer and cannot exceed available stock. Adding a product already in the cart increases its quantity.

## Orders

All order endpoints require authentication and operate only on the signed-in user's orders.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/orders/checkout/` | Create an order from current cart |
| GET | `/orders/` | List current user's orders |
| GET | `/orders/<order_id>/` | Retrieve one of current user's orders |
| POST | `/orders/<order_id>/pay/` | Simulate payment |

Checkout has no required body. It rejects missing/empty carts and insufficient stock. A successful checkout returns the created order with nested items.

Demo payment has no payment-provider request body. It marks the order paid and processing. It does not charge money.

## Status values

Order `status` values: `pending`, `processing`, `completed`, `cancelled`.

Order `payment_status` values: `unpaid`, `paid`.

## Error handling

DRF validation and permission errors are returned as HTTP error responses with JSON detail/field messages. Exact error payloads depend on the failing validation or permission.
