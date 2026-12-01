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

## Captain Registration Endpoint

Registers a captain with their vehicle details and returns an authentication
token.

### `POST /captains/register`

### Request body

Send a JSON object with these fields:

| Field | Required | Validation |
| --- | --- | --- |
| `email` | Yes | Must be a valid email address. |
| `fullname.firstname` | Yes | Must be at least 3 characters long. |
| `fullname.lastname` | Yes | Must be at least 3 characters long (enforced by the model). |
| `password` | Yes | Must be at least 6 characters long. |
| `vehicle.color` | Yes | Must be at least 3 characters long. |
| `vehicle.plate` | Yes | Must be at least 3 characters long. |
| `vehicle.capacity` | Yes | Must be at least 1. |
| `vehicle.vehicleType` | Yes | The route validator accepts `car`, `motorcyle`, or `auto`. |

Example:

```json
{
  "fullname": {
    "firstname": "Jordan",
    "lastname": "Lee"
  },
  "email": "jordan@example.com",
  "password": "secure123",
  "vehicle": {
    "color": "blue",
    "plate": "ABC123",
    "capacity": 4,
    "vehicleType": "car"
  }
}
```

### Responses

#### `201 Created`

Registration succeeded. The response contains an authentication token and the
created captain:

```json
{
  "token": "<authentication-token>",
  "captain": "<captain-document>"
}
```

The password is hashed before storage. The newly created document is returned
directly, however, so its hashed password may also be present in `captain`.

#### `400 Bad Request`

Request validation failed; the response contains an `errors` array. If the
email is already registered, the response is:

```json
{
  "message": "Captain already exit"
}
```

**Implementation note:** The route validator spells the motorcycle type as
`motorcyle`, while the captain model defines it as `motorcycle`. As a result,
`motorcycle` fails route validation and `motorcyle` fails model validation;
use `car` or `auto` until those values are made consistent.

## Captain Login Endpoint

Authenticates an existing captain and returns an authentication token. The
token is also set in the `token` cookie.

### `POST /captains/login`

### Request body

| Field | Required | Validation |
| --- | --- | --- |
| `email` | Yes | Must be a valid email address. |
| `password` | Yes | Must be at least 6 characters long. |

Example:

```json
{
  "email": "jordan@example.com",
  "password": "secure123"
}
```

### Responses

#### `200 OK`

Login succeeded:

```json
{
  "token": "<authentication-token>",
  "captain": "<captain-document>"
}
```

The login controller explicitly selects the stored password hash when finding
the captain, then returns that document. The returned `captain` may therefore
include the password hash.

#### `400 Bad Request`

The request failed validation, or the email or password did not match:

```json
{
  "message": "Invalid email or password"
}
```

Validation errors are returned in an `errors` array.

## Captain Profile Endpoint

Returns the profile of the authenticated captain.

### `GET /captains/profile`

No request body is required. Authenticate using the `token` cookie or an
`Authorization: Bearer <token>` header.

### Responses

#### `200 OK`

```json
{
  "captain": "<captain-document>"
}
```

The password is excluded from this profile query.

#### `401 Unauthorized`

The token is missing, invalid, expired, or blacklisted:

```json
{
  "message": "Unauthorized"
}
```

## Captain Logout Endpoint

Blacklists the authenticated token and clears the `token` cookie.

### `GET /captains/logout`

No request body is required. Send the `token` cookie or an
`Authorization: Bearer <token>` header.

### Responses

#### `200 OK`

```json
{
  "message": "Logout successfully"
}
```

#### `401 Unauthorized`

The token is missing, invalid, expired, or blacklisted:

```json
{
  "message": "Unauthorized"
}
```
