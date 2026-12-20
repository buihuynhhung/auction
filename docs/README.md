# Documentation Map

This directory holds the technical documentation for the auction marketplace and the
"harness" files that guide how humans and AI agents work on the codebase.

For setup and a feature overview, start with the root [README](../README.md)
([Tiếng Việt](../README.vi.md)).

## Application docs

- `ARCHITECTURE.md`: current architecture, layers, modules and runtime surfaces.
- `PROJECT_MAP.md`: where routes, APIs, business logic and data live.
- `TEST_MATRIX.md`: which behaviors are covered by tests.
- `GLOSSARY.md`: shared terms.

## Harness docs

- `HARNESS.md`: how humans and agents collaborate.
- `FEATURE_INTAKE.md`: how prompts become tiny, normal, or high-risk work.
- `CONTEXT_RULES.md`: what context agents should load for a task.
- `TRACE_SPEC.md`: how agent execution traces are scored.
- `HARNESS_BACKLOG.md`, `HARNESS_COMPONENTS.md`, `HARNESS_MATURITY.md`: harness
  improvement list, components and maturity model.

## Folders

- `product/`: product notes.
- `stories/`: feature packets and backlog.
- `decisions/`: durable decisions and tradeoffs.
- `templates/`: reusable spec-intake, story, plan, decision, and validation formats.

## Current State

The application is implemented and released as v0.1.0 (see
[CHANGELOG](../CHANGELOG.md)). Unit tests run with `npm test`, and GitHub Actions CI
runs lint, tests and build on every push to `main` and every pull request.
Deployment automation is not set up yet.
