# User Registration Endpoint

Registers a new user and returns an authentication token with the created user.

## `POST /users/register`

### Request body

Send a JSON object with these fields:

| Field | Required | Validation |
| --- | --- | --- |
| `email` | Yes | Must be a valid email address. |
| `fullname.firstname` | Yes | Must be at least 3 characters long. |
| `password` | Yes | Must be at least 6 characters long. |
| `fullname.lastname` | No | Optional; if provided, must be at least 3 characters long. |

Example:

```json
{
  "fullname": {
    "firstname": "Taylor",
    "lastname": "Morgan"
  },
  "email": "taylor@example.com",
  "password": "secure123"
}
```

### Responses

#### `201 Created`

Registration succeeded. The response includes an authentication token and the created user:

```json
{
  "token": "<authentication-token>",
  "user": {
    "_id": "<user-id>",
    "fullname": {
      "firstname": "Taylor",
      "lastname": "Morgan"
    },
    "email": "taylor@example.com"
  }
}
```

The password is hashed before it is stored and is excluded from user query results by default.

#### `400 Bad Request`

One or more request fields failed validation. The response contains the validation errors:

```json
{
  "errors": [
    {
      "msg": "Invalid Email",
      "path": "email"
    }
  ]
}
```
