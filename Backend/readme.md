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

## User Login Endpoint

Authenticates an existing user and returns an authentication token.

### `POST /users/login`

### Request body

Send a JSON object with both of these fields:

| Field | Required | Validation |
| --- | --- | --- |
| `email` | Yes | Must be a valid email address. |
| `password` | Yes | Must be at least 6 characters long. |

Example:

```json
{
  "email": "taylor@example.com",
  "password": "secure123"
}
```

### Responses

#### `200 OK`

Login succeeded. The response contains an authentication token and the user:

```json
{
  "token": "<authentication-token>",
  "user": "<user-document>"
}
```

#### `400 Bad Request`

The email or password failed validation. The response contains the validation errors in an `errors` array.

#### `401 Unauthorized`

The email was not found or the password did not match:

```json
{
  "message": "Invalid email or password"
}
```

## User Profile Endpoint

Returns the profile of the authenticated user.

### `GET /users/profile`

No request body is required. Authenticate using the `token` cookie or an
`Authorization: Bearer <token>` header.

### Responses

#### `200 OK`

Returns the authenticated user document:

```json
{
  "_id": "<user-id>",
  "fullname": {
    "firstname": "Taylor",
    "lastname": "Morgan"
  },
  "email": "taylor@example.com"
}
```

#### `401 Unauthorized`

The token is missing, invalid, or expired:

```json
{
  "message": "Unauthorized"
}
```

## User Logout Endpoint

Clears the authentication cookie and records the authenticated token in the
token blacklist.

### `GET /users/logout`

No request body is required. Send the `token` cookie or an
`Authorization: Bearer <token>` header.

### Responses

#### `200 OK`

```json
{
  "message": "Logged out"
}
```

#### `401 Unauthorized`

The token is missing, invalid, or expired. The response is:

```json
{
  "message": "Unauthorized"
}
```
