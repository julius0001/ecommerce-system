# Frontend

## Stack

- React 19
- Vite
- React Router
- Tailwind CSS 4 (Vite plugin)
- Axios

## Source layout

```text
frontend/src/
├── api/
│   ├── auth.js
│   ├── axios.js
│   ├── cart.js
│   ├── chat.js
│   ├── orders.js
│   └── products.js
├── components/
│   ├── Footer.jsx
│   ├── Loading.jsx
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   ├── ProtectedRoute.jsx
│   └── StaffRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Cart.jsx
│   ├── Chat.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── OrderDetails.jsx
│   ├── Orders.jsx
│   ├── ProductDetails.jsx
│   ├── Products.jsx
│   ├── Profile.jsx
│   ├── Register.jsx
│   └── StaffProducts.jsx
├── App.jsx
└── main.jsx
```

The repository also contains an empty `pages/Checkout.jsx` file. It is not imported by `App.jsx`; the cart screen initiates checkout directly.

## Routes

| Path | Component | Access |
|---|---|---|
| `/` | `Home` | Public |
| `/login` | `Login` | Public |
| `/register` | `Register` | Public |
| `/products` | `Products` | Public |
| `/products/:id` | `ProductDetails` | Public |
| `/chat` | `Chat` | Public |
| `/profile` | `Profile` | Authenticated |
| `/cart` | `Cart` | Authenticated |
| `/orders` | `Orders` | Authenticated |
| `/orders/:id` | `OrderDetails` | Authenticated |
| `/staff/products` | `StaffProducts` | Staff only |

The navigation presents Home, Products, Orders, Cart, and Ask Us. Signed-in users also see account/logout controls; staff users see Manage Products.

## API client

`src/api/axios.js`:
- Reads `VITE_API_BASE_URL`, defaulting to `http://127.0.0.1:8000/api`.
- Removes trailing slashes from the configured base URL.
- Adds the stored access token as a Bearer token to requests.
- On a 401 response, attempts one refresh using the stored refresh token.
- Retries the original request with the new access token.
- Clears stored tokens and redirects to `/login` if refresh is unavailable or fails.

`src/api/products.js` also normalizes relative product image paths against the API origin while leaving absolute image URLs unchanged.

## Authentication state

`AuthContext` initializes from `localStorage`, fetches the current profile when an access token exists, and exposes login, logout, profile update, and authentication state to components.

`ProtectedRoute` checks whether an access token exists. `StaffRoute` additionally waits for the profile request and checks the server-provided `is_staff` value.

## Local development

```cmd
cd frontend
npm install
npm run dev
```

Useful scripts from `package.json`:

```cmd
npm run dev
npm run build
npm run preview
npm run lint
```

Set `VITE_API_BASE_URL` in the frontend environment when the API is not at the default local URL. Include `/api` in the value, for example `https://your-api-host.example/api`.

## Security note

The current client stores JWT access and refresh tokens in `localStorage`. This makes them accessible to JavaScript running on the page. Keep dependencies updated, avoid unsafe HTML injection, and consider an HttpOnly-cookie architecture if the application is hardened for production use.
