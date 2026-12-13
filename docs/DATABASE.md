# Database model

The application uses PostgreSQL. Django migrations in each app define the schema.

## Entity relationships

```text
User 1 ───── 1 Cart
Cart 1 ───── * CartItem * ───── 1 Product

User 1 ───── * Order
Order 1 ──── * OrderItem * ──── 0..1 Product

Order 1 ──── 0..1 Payment   (Payment model exists but is not used by active API flow)
```

## Models

### User (`users.User`)

Extends Django's `AbstractUser` and makes `email` unique. Django's standard user fields and staff/superuser flags are retained.

### Product (`products.Product`)

| Field | Meaning |
|---|---|
| `name` | Product name |
| `description` | Product description |
| `category` | Smartphones, Laptops, Accessories, Electronics, or Other |
| `price` | Decimal price with two fractional digits |
| `stock` | Non-negative integer inventory count |
| `image` | Optional uploaded product image |
| `created_at`, `updated_at` | Timestamps |

### Cart (`cart.Cart`)

One-to-one relationship with the user. Exposes computed `total` and `total_items` properties.

### CartItem (`cart.CartItem`)

Belongs to a cart and references a product. Quantity is a positive integer. A unique constraint on `(cart, product)` prevents duplicate rows for the same product in one cart. Subtotal is computed from the current product price multiplied by quantity.

### Order (`orders.Order`)

Belongs to a user. Stores status, payment status, total, optional paid timestamp, and creation/update timestamps.

### OrderItem (`orders.OrderItem`)

Belongs to an order and optionally references a product. It stores `product_name`, `unit_price`, `quantity`, and `subtotal` as order-time values. The product foreign key uses `SET_NULL`, so the order item can remain if its product is deleted.

### Payment (`payments.Payment`)

One-to-one relationship with an order, amount, status, unique transaction reference, and creation timestamp. The model is present, but the root URL configuration does not expose payment endpoints and the current payment action does not create a `Payment` record.

## Important data behavior

- Cart item subtotal uses the product's current price.
- Checkout copies product name and price into the order item, preserving an order-time snapshot.
- Checkout deducts stock and removes cart items.
- The demo pay action updates fields on `Order`; it does not create a Payment model record.
