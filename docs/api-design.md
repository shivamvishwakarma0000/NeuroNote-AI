# NeuroNote AI API Design

Base URL:

```txt
/api
```

## Auth

```txt
POST /auth/register
POST /auth/login
POST /auth/google
POST /auth/refresh
POST /auth/logout
GET  /auth/me
PUT  /users/profile
```

## Notes

```txt
GET    /notes
POST   /notes
GET    /notes/{id}
PUT    /notes/{id}
DELETE /notes/{id}
PATCH  /notes/{id}/pin
PATCH  /notes/{id}/favorite
GET    /notes/search?q=
```

## Folders And Categories

```txt
GET    /folders
POST   /folders
PUT    /folders/{id}
DELETE /folders/{id}

GET    /categories
POST   /categories
PUT    /categories/{id}
DELETE /categories/{id}
```

## Drawing, OCR, And PDF

```txt
POST /drawings
PUT  /drawings/{id}
POST /ocr/image
POST /pdf/upload
GET  /pdf/{id}
POST /pdf/{id}/annotations
```

## AI

```txt
POST /ai/explain
POST /ai/solve
POST /ai/summarize
POST /ai/translate
POST /ai/rewrite
POST /ai/simplify
POST /ai/chat
```

Suggested request body:

```json
{
  "noteId": "uuid",
  "selectedText": "x^2 + 5x + 6 = 0",
  "context": "Algebra homework note",
  "targetLanguage": "Hindi"
}
```

Suggested response body:

```json
{
  "action": "solve",
  "result": "x = -2 or x = -3",
  "steps": [
    "Factor x^2 + 5x + 6 as (x + 2)(x + 3)",
    "Set each factor equal to zero",
    "Solve x + 2 = 0 and x + 3 = 0"
  ]
}
```

## Offline Sync

```txt
POST /sync/push
GET  /sync/pull?since=
```

Use client-generated UUIDs so offline-created notes can sync without ID remapping.
