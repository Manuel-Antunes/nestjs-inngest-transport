# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-04

### Changed

- **Breaking:** handlers use Nest's plain `@EventPattern`; what is Inngest-specific about a pattern
  is set on the strategy instead of on a decorator of this package's own.
- **Breaking:** `@InngestEventPattern` and `InngestPatternExtras` are removed, and the
  `@EventPattern(pattern, { inngest: config })` extras are no longer read. Move the configuration
  to the strategy's `patterns` (or to an object pattern, below). To bind a handler to Inngest alone
  in a hybrid application, use `@EventPattern(pattern, INNGEST_TRANSPORT)`.

### Added

- `patterns` on `InngestStrategy`: each pattern's function configuration, and the `triggers` a
  wildcard pattern stands for, keyed by the pattern as the controller declares it.

  ```ts
  new InngestStrategy({
    inngest,
    patterns: {
      'orders.paid': { id: 'charge-order', concurrency: { limit: 1 }, retries: 2 },
      'orders.#': { triggers: ['orders.placed', 'orders.shipped'] },
    },
  });
  ```

- Object patterns, as other Nest transports take them, typed with the optional `InngestPattern`:
  `@EventPattern<InngestPattern>({ event: 'orders.paid', retries: 2 })` binds the handler for
  `event` and makes the rest its configuration. The strategy's `patterns` entry is merged over it.

## [0.1.1] - 2026-10-28

### Fixed

- The package check reads `npm pack --json` as npm 12 writes it — an object keyed by package
  name — as well as the array npm 11 wrote, so the release workflow, which runs the latest npm,
  checks the tarball again.

## [0.1.0] - 2026-10-28

First public release.

### Added

- `InngestStrategy`: every `@EventPattern` becomes an Inngest function, mounted on the host
  application's **Express or Fastify** adapter (detected from the adapter) at `/api/inngest`.
- `InngestClientProxy`: `emit()` sends an Inngest event; works with `ClientsModule` through
  `customClass`.
- `InngestRecordBuilder`: idempotency key, timestamp, sessions and `user` entries per send.
- `InngestContext`: the event, its name, the step tools, the run id, the attempt and the batch.
- `@InngestEventPattern(pattern, config?)`: `@EventPattern` bound to this transport, with the
  function's configuration type-checked; `INNGEST_TRANSPORT`, the transport id.
- Function configuration for every function (`functionConfig`, `retries`) and per pattern — the
  decorator's `config`, or `@EventPattern(pattern, { inngest: { … } })`.
- `InngestExceptionFilter`: lets `NonRetriableError`, `RetryAfterError` and every other error reach
  Inngest as itself instead of Nest's generic `Internal server error`.
- `InngestTriggers`: literal and `.*` routing-key patterns out of the box, custom resolvers for
  wildcard namespaces, and one-run-per-event claiming across overlapping patterns.
- `nestjs-inngest-transport/testing`: `FakeInngest`.
- Refuses to start once the application is listening, where the functions would be unreachable.

[Unreleased]: https://github.com/Manuel-Antunes/nestjs-inngest-transport/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/Manuel-Antunes/nestjs-inngest-transport/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/Manuel-Antunes/nestjs-inngest-transport/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/Manuel-Antunes/nestjs-inngest-transport/releases/tag/v0.1.0
