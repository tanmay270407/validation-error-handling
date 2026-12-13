# Validation and Error Handling

An Express API demonstrating request-body schema validation with Zod and one centralized error handler.

## Requirements
- Node.js and npm

## Installation and start

```bash
npm install
npm start
```

The server runs at http://localhost:3000.

## Routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Checks whether the API is running |
| POST | `/api/users` | Validates and accepts user data |
| Any unmatched route | Any other path | Returns a JSON 404 error |

## Test request

Send a POST request to `http://localhost:3000/api/users` with this JSON body:

```json
{
  "name": "Tanmay",
  "email": "tanmay@example.com"
}
```

A valid request returns HTTP 201 and a JSON success response.

Try invalid data:

```json
{
  "name": "T",
  "email": "not-an-email"
}
```

This returns HTTP 400 with a clear JSON error message.

## Centralized error handling

All application errors are passed to one Express error-handling middleware. Unexpected server errors return a generic message. Stack traces are never included in API responses.
