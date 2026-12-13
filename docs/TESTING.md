# Testing and quality checks

## Backend tests

The backend uses Django's test runner and Django REST Framework's `APITestCase`.

Run from the `backend/` directory:

```cmd
python manage.py test --keepdb
```

The checked-in test modules contain 19 tests:

| Test area | Coverage present |
|---|---|
| Product API | List, detail, existence, categories, category filtering |
| Staff product permissions | Anonymous/customer write rejection, staff creation, image upload, positive price, update/delete restrictions |
| Shopping assistant | Matching catalogue product, stock response, empty/oversized/non-object question rejection, cheapest query |
| User profile | Staff flag remains read-only, name updates, authentication required |
| Cart | No implemented test cases in current test module |
| Orders | No implemented test cases in current test module |
| Payments | No implemented test cases in current test module |

The project owner previously ran the suite with `--keepdb`: 19 tests ran and passed. A non-`--keepdb` run also completed the assertions but encountered a test-database teardown error because another connection was still using the test database. The `--keepdb` run preserved the test database and exited successfully.

## Frontend checks

Available npm scripts:

```cmd
npm run lint
npm run build
```

- `lint` runs ESLint.
- `build` runs the Vite production build.

## Recommended additional tests

Before expanding the application, add tests for:
- Cart creation, item addition, duplicate-product quantity increment, stock limits, ownership, update, delete, and clear.
- Checkout empty-cart behavior, insufficient stock, order item snapshots, stock deduction, cart clearing, and transaction rollback.
- Order history/detail ownership.
- Demo payment success, repeat-payment rejection, and ownership.
- Concurrent checkout/inventory behavior.
- Authentication refresh and logout behavior in frontend tests.
- End-to-end customer and staff workflows.

Do not describe these recommendations as existing test coverage until tests have been added.
