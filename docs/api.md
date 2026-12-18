# LearnSpace REST API

[OpenAPI schema](../backend/openapi.json) · [Local schema](http://localhost:4000/openapi.json)

Send a bearer workspace key in the Authorization header and JSON for writes. GET /health is public.

| Method | Path | Action |
|---|---|---|
| GET | /api/v1/workspace | List records and metrics |
| POST | /api/v1/courses | Create course |
| POST | /api/v1/lessons | Create lesson |
| PATCH | /api/v1/lessons | Update personal progress |
| POST | /api/v1/ask | Ask about one course |

## Create a course

POST /api/v1/courses

~~~json
{
  "title": "Accessible interfaces",
  "instructor": "Hani"
}
~~~

## Create a lesson

Use the returned createdId as parentId in POST /api/v1/lessons.

~~~json
{
  "title": "Keyboard basics",
  "content": "Use Tab to move between controls. A visible focus ring helps you keep your place.",
  "minutes": "10",
  "parentId": 1
}
~~~

## Status values

Not started · Studying · Completed

PATCH /api/v1/lessons accepts id and status. Missing credentials return 401, restricted actions 403 and unknown or foreign records 404.
