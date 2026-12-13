# Mj-Store — Full-Stack E-Commerce System

Mj-Store is a full-stack e-commerce demonstration application for browsing technology products, managing a shopping cart, placing orders, and reviewing order/payment status. It has a React frontend and a Django REST Framework API backed by PostgreSQL.

**Live application:** https://ecommerce-system-alpha.vercel.app/  
**Source code:** https://github.com/julius0001/ecommerce-system

> **Demo payment notice:** The payment action is simulated by the application. It does not contact M-Pesa, a bank, or a payment processor, and it does not charge real money.

## Features

- Account registration and username/password login.
- JWT access and refresh tokens.
- Public product catalogue with search, category filtering, sorting, and pagination.
- Product details, prices, stock counts, and product images.
- Authenticated shopping cart with quantity updates, item removal, and clear-cart action.
- Checkout that creates an order, snapshots item names/prices, deducts stock, and empties the cart.
- Customer-specific order history and order details.
- Simulated payment that marks an order paid and moves it to processing.
- Staff-only product creation, editing, deletion, and image upload.
- Catalogue-based shopping assistant for product matching, budget queries, cheapest options, and stock questions.

The shopping assistant uses application code and the current product catalogue. It is **not an LLM-powered chatbot** and does not require an external AI API key.

## Technology stack

| Area | Technologies |
|---|---|
| Frontend | React 19, Vite, React Router, Tailwind CSS 4, Axios |
| Backend | Python, Django 6.1, Django REST Framework |
| Authentication | Simple JWT |
| Database | PostgreSQL |
| Product media | Cloudinary |
| Static files | WhiteNoise |
| Backend hosting | Render |
| Frontend hosting | Vercel |
| Database hosting | Neon PostgreSQL |

## Repository layout

```text
.
├── backend/
│   ├── config/             # Django settings, root URLs, WSGI/ASGI
│   ├── users/              # Custom user, registration, profile
│   ├── products/           # Catalogue API and shopping assistant
│   ├── cart/               # Cart and cart-item operations
│   ├── orders/             # Checkout, order history, demo payment
│   ├── payments/           # Payment model; no active payment API flow
│   ├── storage_backends/   # Cloudinary Django storage adapter
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/api/            # Axios client and API modules
│   ├── src/components/     # Shared navigation, guards, product card, etc.
│   ├── src/context/        # Authentication context
│   ├── src/pages/          # Route-level screens
│   └── vercel.json         # SPA rewrite
├── docs/                   # Project and developer documentation
├── postman/                # Postman workspace resource folder
├── .env.example            # Safe environment-variable template
└── README.md
```

## Run locally

### Prerequisites

- Python compatible with the pinned backend dependencies.
- Node.js and npm compatible with the installed Vite version.
- PostgreSQL database.
- Cloudinary account and credentials for the configured media storage.

### 1. Configure environment variables

Copy `.env.example` to `.env` in the repository root and replace the placeholder values. Do not commit `.env` or share its secrets.

The backend settings read database, Django security, CORS, and Cloudinary values from the environment. See [Environment configuration](docs/ENVIRONMENT.md).

### 2. Start the backend

From the repository root, using Windows Command Prompt:

```cmd
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The local API base is `http://127.0.0.1:8000/api/`.

### 3. Start the frontend

Open a second terminal:

```cmd
cd frontend
npm install
npm run dev
```

Vite normally serves the frontend at `http://localhost:5173`. The frontend uses that local API by default. To point it elsewhere, define `VITE_API_BASE_URL`, including the `/api` suffix.

## Frontend routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Home and product highlights |
| `/products` | Public | Catalogue, search, category filters |
| `/products/:id` | Public | Product details |
| `/chat` | Public | Mj-Store shopping assistant |
| `/register` | Public | Create an account |
| `/login` | Public | Sign in |
| `/profile` | Signed-in user | View/update profile fields supported by the API |
| `/cart` | Signed-in user | Manage cart and initiate checkout |
| `/orders` | Signed-in user | Order history |
| `/orders/:id` | Signed-in user | Order detail and demo payment |
| `/staff/products` | Staff user | Manage catalogue products |

## API overview

The API is rooted at `/api/`. Main endpoint groups:

- `/api/auth/` — registration, login, token refresh, profile.
- `/api/products/` — product catalogue and category endpoint.
- `/api/chat/` — catalogue-based shopping assistant.
- `/api/cart/` — current user's cart.
- `/api/orders/` — checkout, order history, order details, demo payment.

See [API reference](docs/API.md) for methods, request examples, and access requirements.

## Tests and quality checks

Run backend tests from `backend/`:

```cmd
python manage.py test --keepdb
```

The project test suite currently contains 19 tests across product catalogue permissions/validation, shopping assistant input and matching, and profile permissions/updates. Cart, order, and payment test modules currently contain placeholders rather than implemented test cases.

Frontend scripts:

```cmd
npm run lint
npm run build
```

See [Testing](docs/TESTING.md).


The `postman/` directory currently contains only the workspace globals scaffold; no ready-to-run collection or environment export was present in the inspected archive.

## Important implementation boundaries

- **Payment is simulated.** The `/api/orders/<id>/pay/` endpoint changes database status fields; it does not initiate or verify a real payment.
- **Shopping assistant is rule-based/catalogue-based.** It uses keyword matching and product data, not a generative AI model.
- **Authentication tokens are stored in browser `localStorage`.** This is convenient for the demo but increases exposure if an XSS vulnerability exists.
- **Email delivery is not implemented in the application flow.** A `MAILERS` configuration object exists in Django settings, but the inspected app code does not call Django email-sending functions.
- The `payments` Django app contains a `Payment` model, but it is not connected to an API route in the root URL configuration. The active demo payment flow is implemented in `orders`.
- The frontend includes an empty `Checkout.jsx` file; checkout is currently initiated from the cart page and then displayed on the order-details route.

## Detailed documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Features and workflows](docs/FEATURES.md)
- [Frontend](docs/FRONTEND.md)
- [Backend](docs/BACKEND.md)
- [API reference](docs/API.md)
- [Database model](docs/DATABASE.md)
- [Authentication and permissions](docs/AUTHENTICATION.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Testing](docs/TESTING.md)
- [Environment variables](docs/ENVIRONMENT.md)

## License

No license file was present in the inspected repository snapshot. Add a license before redistributing the project if you intend to grant reuse rights.
