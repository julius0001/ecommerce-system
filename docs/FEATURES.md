# Features and user workflows

## Customer features

### Account registration and sign-in

Registration collects username, email, first name, last name, password, and password confirmation. The backend requires a password of at least eight characters and matching confirmation. Email is unique on the custom user model.

Login accepts username and password and returns Simple JWT access and refresh tokens.

### Product discovery

The catalogue supports:
- Searching product name and description.
- Filtering by category.
- Filtering to products with stock using the API's `in_stock=true` query parameter.
- Ordering by name, price, or creation date.
- Pagination (12 results per page by default).

Product details show the description, price, image when present, and current stock. The product serializer accepts JPEG, PNG, and WebP images up to 5 MB.

### Shopping cart

A signed-in user has one cart. Cart operations include viewing the cart, adding a product, changing quantity, removing an item, and clearing the cart. The API checks requested quantities against current stock.

Adding a product already in the cart increments its existing quantity rather than creating a second cart row for the same product.

### Checkout and orders

Checkout creates an order from the current cart. The backend:
1. Rejects a missing or empty cart.
2. Checks each cart item's requested quantity against current stock.
3. Creates an order with pending/unpaid status.
4. Creates order items with product-name and unit-price snapshots.
5. Reduces product stock.
6. Deletes the cart items.

The checkout operation is wrapped in a database transaction. Customers can view their own order history and individual order details.

### Simulated payment

The order detail screen can call the demo payment endpoint. The endpoint marks an unpaid order as paid, changes its order status to processing, and records a timestamp. It rejects an order that is already marked paid.

This is a demonstration state change only. There is no M-Pesa, card processor, bank integration, payment callback, or real charge.

### Catalogue-based shopping assistant

The public `/chat` screen sends a question to `POST /api/chat/`. The backend:
- Responds to greetings.
- Directs order/track questions to the Orders page.
- Matches words in the question against product names and descriptions.
- Understands basic budget phrases such as “under 35000” or “below KSh 35,000”.
- Can sort matching products by lowest price.
- Can report current stock counts.
- Returns up to three matching product records.

Questions are limited to 500 characters. This assistant is implemented with regular expressions and keyword matching. It is not a generative AI model, and its matching should be treated as a convenience feature rather than a general-purpose conversational system.

## Staff features

A user whose backend account has `is_staff=True` can access `/staff/products` and create, update, or delete products. Product writes are also enforced by the backend permission class; hiding the staff screen in the frontend is not the only access control.

Product uploads are sent as multipart form data.

## Not currently implemented

The source snapshot does not show:
- Real payment gateway integration.
- Email notifications or transactional email sending.
- A live AI/LLM shopping assistant.
- Dedicated automated tests for cart, order, and payment workflows.
- A payment API route for the separate `payments.Payment` model.
