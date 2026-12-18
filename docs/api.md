# REST v1

[OpenAPI contract](../backend/openapi.json) · Also available at /openapi.json

Send Authorization with Bearer and a provisioned workspace key. Writes use JSON.

| Method | Endpoint          | Purpose                           |
| ------ | ----------------- | --------------------------------- |
| GET    | /api/v1/documents | Read workspace records and totals |
| POST   | /api/v1/documents | Index document                    |
| POST   | /api/v1/ask       | Ask with scoped sources           |
| POST   | /api/v1/search    | Search passages                   |

## Create example

```json
{
  "title": "Returns policy",
  "text": "Unopened products can be returned within 14 days."
}
```

Invalid data returns 400, missing keys 401, restricted operations 403 and missing records 404. An unconfigured model returns 503. Health checks use GET /health.
