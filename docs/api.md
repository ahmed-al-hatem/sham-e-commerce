# API Surface

This document describes the only public HTTP endpoint introduced by P1-M3. It is a minimal server-boundary reference and does not provide application, database, Auth, Supabase, or readiness connectivity.

## `GET /api/health`

The endpoint accepts no query parameters. Unknown query parameters return a typed validation failure.

Successful response:

```json
{
  "ok": true,
  "data": { "status": "ok" },
  "correlationId": "opaque-correlation-id"
}
```

The success response uses HTTP `200`.

Invalid-query response:

```json
{
  "ok": false,
  "error": {
    "kind": "validation",
    "code": "health.invalid_query",
    "retryable": false,
    "correlationId": "opaque-correlation-id"
  }
}
```

Invalid queries use HTTP `400`.

Unexpected failures return the same typed result shape with `kind: "internal"` and `code: "health.internal"`, using HTTP `500`. Raw errors, causes, stacks, provider payloads, environment values, secrets, project identifiers, and customer data are not returned.

The handler performs no Supabase, database, network, dependency, Auth, permission, middleware, or rate-limit work.
