# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-20

First public release.

### Added

- Public marketplace: home page, auction list and auction detail pages with images, item condition, current price, countdown and bid history.
- Accounts: registration, sign-in and sign-out with a JWT session cookie and bcrypt password hashing.
- Bidding with validation of the highest bid and minimum increment inside a database transaction; ties go to the earliest bid.
- Seller workspace to create items with multiple images and schedule auctions, available once an admin grants selling rights.
- Admin dashboard to manage users, items and auctions: change roles, toggle seller rights, delete users and soft-delete items.
- Forgot-password flow through admin-issued temporary passwords, with a forced password change on next sign-in.
- Closing of expired auctions via `npm run auctions:close-expired` or a secret-protected internal API.
- About page, plans page, and light and dark themes.
- Demo seed data, Docker Compose setup for PostgreSQL, and unit tests with the Node.js test runner.
- English and Vietnamese READMEs, MIT license, contributing guide, security policy, issue and PR templates.
- GitHub Actions CI running lint, tests and build.

[Unreleased]: https://github.com/buihuynhhung/auction/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/buihuynhhung/auction/releases/tag/v0.1.0
