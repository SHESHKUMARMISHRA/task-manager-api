# Task Manager API ⚡

![Node.js](https://img.shields.io/badge/Node.js-20-green?style=for-the-badge)
![Express](https://img.shields.io/badge/Express-4.18-blue?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-6.0-green?style=for-the-badge)
![Redis](https://img.shields.io/badge/Redis-7.0-orange?style=for-the-badge)
![JWT](https://img.shields.io/badge/JWT-Secure-yellow?style=for-the-badge)

A **RESTful Task Manager API** with JWT-based authentication, built using Node.js, Express, MongoDB, and Redis.  
Designed to **showcase backend development skills** in a portfolio.

---

## 🚀 Live Demo

- **API Base URL (Local)**: `http://localhost:5000`
- Test endpoints with **Postman** or **Insomnia**.

---

## 💡 Features

- CRUD operations for tasks (`GET`, `POST`, `PUT`, `DELETE`)
- JWT **Access & Refresh Token** authentication
- Redis-based refresh token storage
- Input validation & error handling
- Logging with `morgan`
- CORS enabled for frontend integration

---

## ⚡ Quick Start

1. Clone the repo:

 - git clone https://github.com/sheshmishra/task-manager-api.git
 - cd task-manager-api

2. Install dependencies:

npm install

3. Start MongoDB and Redis locally:

# MongoDB
mongod

# Redis
redis-server


## Environment Variables

Create a .env file in the root directory:

PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/mydb

ACCESS_TOKEN_SECRET=your_access_secret_here_32chars
ACCESS_TOKEN_EXPIRY=15m

REFRESH_TOKEN_SECRET=your_refresh_secret_here_32chars
REFRESH_TOKEN_EXPIRY=7d

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

## Running the Server

# Start the server in development
npm run dev

Server will run at: http://localhost:5000


| Method | Endpoint    | Description                          | Headers/Body                                   |
| ------ | ----------- | ------------------------------------ | ---------------------------------------------- |
| POST   | /api/login  | Login user and get JWT tokens        | Body: `{ "email": "test@example.com" }`        |
| POST   | /api/logout | Logout user and delete refresh token | Header: `Authorization: Bearer <access_token>` |


| Method | Endpoint       | Description       | Body/Params                                                                                                    |
| ------ | -------------- | ----------------- | -------------------------------------------------------------------------------------------------------------- |
| GET    | /api/tasks     | Get all tasks     | Header: `Authorization: Bearer <access_token>`                                                                 |
| GET    | /api/tasks/:id | Get task by ID    | Header: `Authorization: Bearer <access_token>`                                                                 |
| POST   | /api/tasks     | Create a new task | Header: `Authorization: Bearer <access_token>`, Body: `{ "title": "", "description": "", "completed": false }` |
| PUT    | /api/tasks/:id | Update a task     | Header: `Authorization: Bearer <access_token>`, Body: `{ "title": "", "description": "", "completed": false }` |
| DELETE | /api/tasks/:id | Delete a task     | Header: `Authorization: Bearer <access_token>`                                                                 |

## Authentication ##

- Access Token: Short-lived token (15 min) passed in Authorization header.

- Refresh Token: Long-lived token (7 days) stored in Redis.

- Logout route deletes the refresh token from Redis.

Example Header:

Authorization: Bearer <access_token>


## Error Handling

 Returns proper HTTP status codes for errors:

- 400: Validation errors
- 401: No token provided
- 403: Invalid or expired token
- 404: Resource not found
- 500: Server errors



![alt text](image.png)

![alt text](image-1.png)

![alt text](image-2.png)

![alt text](image-3.png)

![alt text](image-4.png)


## **🤝 Connect With Me**

If you're a recruiter, senior developer, mentor, or collaborator —
I'd love to connect!

**Shesh Kumar Mishra**
📧 Email: mishrakshesh14287@gmail.com
💼 LinkedIn: https://www.linkedin.com/in/sheshmishra/
🌐 Portfolio:https://github.com/SHESHKUMARMISHRA