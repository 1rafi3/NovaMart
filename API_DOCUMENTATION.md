# NovaMart REST API Documentation

Production-ready Express.js, TypeScript, Prisma ORM, and PostgreSQL Backend API application documentation.

- **Base URL**: `http://localhost:5000/api`
- **Content-Type**: `application/json`
- **Authentication**: Bearer Token (`Authorization: Bearer <token>`)

---

## Response Structure

All API responses strictly adhere to the following JSON structure:

### Success Response Example
```json
{
  "success": true,
  "message": "Resource fetched successfully",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

### Error Response Example
```json
{
  "success": false,
  "message": "Error description message",
  "error": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

---

## API Endpoints Overview

| Module | Method | Endpoint | Auth Required | Role | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **System** | `GET` | `/health` | No | Any | System health check |
| **Auth** | `POST` | `/api/auth/register` | No | Any | User registration |
| **Auth** | `POST` | `/api/auth/login` | No | Any | User login & JWT issuance |
| **Auth** | `GET` | `/api/auth/me` | Yes | Any | Get current user profile |
| **Users** | `GET` | `/api/users` | Yes | `ADMIN` | Get all active users |
| **Users** | `GET` | `/api/users/:id` | Yes | Any | Get user by ID |
| **Users** | `PATCH` | `/api/users/:id` | Yes | Any | Update user details |
| **Users** | `DELETE` | `/api/users/:id` | Yes | `ADMIN` | Soft delete user |
| **Categories** | `GET` | `/api/categories` | No | Any | Get all active categories |
| **Categories** | `GET` | `/api/categories/:id` | No | Any | Get category by ID |
| **Categories** | `POST` | `/api/categories` | Yes | `ADMIN` | Create new category |
| **Categories** | `PATCH` | `/api/categories/:id` | Yes | `ADMIN` | Update category |
| **Categories** | `DELETE` | `/api/categories/:id` | Yes | `ADMIN` | Soft delete category |
| **Products** | `GET` | `/api/products` | No | Any | Get all active products (search/filter/pagination) |
| **Products** | `GET` | `/api/products/:id` | No | Any | Get product details by ID |
| **Products** | `POST` | `/api/products` | Yes | Any | Create new product |
| **Products** | `PATCH` | `/api/products/:id` | Yes | Owner/ADMIN | Update product details |
| **Products** | `DELETE` | `/api/products/:id` | Yes | Owner/ADMIN | Soft delete product |
| **Reviews** | `GET` | `/api/reviews` | No | Any | Get all active reviews |
| **Reviews** | `GET` | `/api/reviews/:id` | No | Any | Get review by ID |
| **Reviews** | `POST` | `/api/reviews` | Yes | Any | Submit product review |
| **Reviews** | `PATCH` | `/api/reviews/:id` | Yes | Owner/ADMIN | Update review comment/rating |
| **Reviews** | `DELETE` | `/api/reviews/:id` | Yes | Owner/ADMIN | Soft delete review |

---

## Detailed Endpoint Documentation

### 1. Authentication Endpoints

#### Register User
- **Endpoint**: `/api/auth/register`
- **Method**: `POST`
- **Description**: Registers a new user account.
- **Request Body**:
```json
{
  "email": "user@example.com",
  "password": "Password123",
  "name": "Jane Doe",
  "role": "USER"
}
```
- **Response** (Status `201 Created`):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "c1f7a240-...",
      "email": "user@example.com",
      "name": "Jane Doe",
      "role": "USER",
      "createdAt": "2026-08-11T01:00:00.000Z",
      "updatedAt": "2026-08-11T01:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1Ni..."
  }
}
```

#### User Login
- **Endpoint**: `/api/auth/login`
- **Method**: `POST`
- **Description**: Authenticates existing user and returns JWT token.
- **Request Body**:
```json
{
  "email": "user@example.com",
  "password": "Password123"
}
```
- **Response** (Status `200 OK`):
```json
{
  "success": true,
  "message": "User logged in successfully",
  "data": {
    "user": {
      "id": "c1f7a240-...",
      "email": "user@example.com",
      "name": "Jane Doe",
      "role": "USER"
    },
    "token": "eyJhbGciOiJIUzI1Ni..."
  }
}
```

---

### 2. User Endpoints

#### Get All Users
- **Endpoint**: `/api/users`
- **Method**: `GET`
- **Auth**: Required (`ADMIN` role)
- **Response** (Status `200 OK`):
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": "c1f7a240-...",
      "email": "admin@example.com",
      "name": "System Admin",
      "role": "ADMIN"
    }
  ]
}
```

#### Soft Delete User
- **Endpoint**: `/api/users/:id`
- **Method**: `DELETE`
- **Auth**: Required (`ADMIN` role)
- **Response** (Status `200 OK`):
```json
{
  "success": true,
  "message": "User soft-deleted successfully",
  "data": {
    "id": "c1f7a240-...",
    "email": "user@example.com",
    "isDeleted": true
  }
}
```

---

### 3. Product Endpoints

#### Create Product
- **Endpoint**: `/api/products`
- **Method**: `POST`
- **Auth**: Required
- **Request Body**:
```json
{
  "title": "Smart Watch Series 9",
  "description": "Fitness tracking, heart rate monitor, battery 48hrs",
  "price": 399.99,
  "stock": 15,
  "status": "AVAILABLE",
  "categoryId": "d3b07384-..."
}
```
- **Response** (Status `201 Created`):
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "f8a91b2c-...",
    "title": "Smart Watch Series 9",
    "slug": "smart-watch-series-9-123456",
    "price": 399.99,
    "status": "AVAILABLE",
    "isDeleted": false
  }
}
```

---

## Status Codes Summary

| HTTP Code | Name | Description |
| :--- | :--- | :--- |
| `200` | OK | Request succeeded. |
| `201` | Created | Resource created successfully. |
| `400` | Bad Request | Validation error or invalid input parameters. |
| `401` | Unauthorized | Missing, invalid, or expired JWT token. |
| `403` | Forbidden | User does not have sufficient role/permissions. |
| `404` | Not Found | Requested entity or route was not found. |
| `409` | Conflict | Unique constraint violation (e.g. email or slug duplicate). |
| `500` | Internal Server Error | Server runtime exception. |
