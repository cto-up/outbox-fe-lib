# outbox-fe-lib

Frontend library for the outbox module. Consumed by hub (and any future app
that needs the outbox UI) via git submodule.

## Layout

- **`lib/`** — generated TypeScript client (models + services) for the outbox
  OpenAPI spec. Wiped and regenerated on every `make openapi` run in
  [`outbox-lib`](https://github.com/cto-up/outbox-lib). **Do not edit by hand.**
- Everything outside `lib/` (when added) is hand-authored.

## Regenerating the client

```sh
cd ../outbox-lib
make openapi
```

That target writes into `../outbox-fe-lib/lib/` (sibling checkout). Commit the
result here, then bump the submodule pointer in the consumer app.
