# Contributing

Thanks for your interest in improving Auction Marketplace! This guide explains how to set up the project and submit changes.

## Getting set up

Follow [Getting started](./README.md#getting-started) in the README to install dependencies, start PostgreSQL with Docker and seed demo data. The dev server runs on http://localhost:3001.

## Workflow

1. Open an issue first for anything bigger than a small fix, so we can agree on the approach.
2. Create a branch from `main`, for example `feat/bid-notifications` or `fix/login-redirect`.
3. Keep each pull request focused on one change.
4. Fill in the pull request template and link the related issue.

## Before you open a pull request

Run the same checks as CI:

```bash
npm run lint
npm test
npm run build
```

Also:

- Add or update tests in `src/lib/*.test.ts` when you change business rules (bidding, auction closing, sessions).
- Run `npm run db:migrate` and commit the generated migration when you change `prisma/schema.prisma`.
- Update `README.md` **and** `README.vi.md` when a change affects setup or features.
- Never commit `.env` files, secrets or files under `public/uploads/items/`.

## Business rules to preserve

These rules are relied on throughout the app. Please do not change them without discussing in an issue first:

- Bids are validated against the current highest bid and the minimum increment inside a database transaction.
- The winner is the highest bid; ties go to the earliest bid.
- Only admins can grant selling rights (`sellerPlanActive`).
- Deleting an item is a soft delete: the item is archived and unfinished auctions are cancelled, while bids and history are kept.

See [AGENTS.md](./AGENTS.md) and [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for more detail.

## Commit messages

Use short, imperative messages such as `Add bid history pagination` or `Fix session expiry check`.

## License

Please read and follow our [Code of Conduct](./CODE_OF_CONDUCT.md).

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
