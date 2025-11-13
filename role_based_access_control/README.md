# 🔐 Role-Based Access Control (RBAC) API using Node.js + Express + JWT

This project demonstrates **authentication and authorization** with different user roles — **Admin**, **Moderator**, and **User**.

## 🚀 Features
- Login with username and password
- Generate JWT with user role
- Middleware for token verification
- Role-based route protection

## 🧩 Roles & Access
| Route | Accessible By |
|--------|----------------|
| `/admin/dashboard` | Admin |
| `/moderator/manage` | Moderator, Admin |
| `/user/profile` | User, Moderator, Admin |

## ⚙️ Setup & Run

### 1️⃣ Install dependencies
```bash
npm install
```

### 2️⃣ Start the server
```bash
npm start
```
Server runs on **http://localhost:4000**

### 3️⃣ Test with these credentials:
| Username | Password | Role |
|-----------|-----------|------|
| admin | admin123 | Admin |
| mod | mod123 | Moderator |
| user | user123 | User |

### 4️⃣ Use Example Requests
**Login**
```bash
POST http://localhost:4000/login
Content-Type: application/json
{
  "username": "admin",
  "password": "admin123"
}
```

**Access Admin Dashboard**
```bash
GET http://localhost:4000/admin/dashboard
Authorization: Bearer <JWT_TOKEN>
```

Invalid or insufficient roles will return:
```json
{ "message": "Access denied: insufficient role privileges" }
```
