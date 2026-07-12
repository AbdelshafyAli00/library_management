# Library Management System API

A RESTful Library Management System built with **NestJS**, **TypeORM**, and **PostgreSQL**. The project provides secure authentication, role-based authorization, book management, category management, and borrowing operations.


## Features

- JWT Authentication
- Role-Based Authorization (Admin & User)
- User Registration & Login
- Books CRUD
- Categories CRUD
- Borrow & Return Books
- Pagination
- Input Validation
- Swagger API Documentation
- Transactions for Borrowing Operations
- Password Hashing using bcrypt


## Technologies

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Passport JWT
- bcrypt
- class-validator
- Swagger (OpenAPI)



## Project Structure

```
src
│
├── auth
├── users
├── books
├── categories
├── borrowings
│
├── app.module.ts
└── main.ts
```



## Authentication

The API uses **JWT Authentication**.

After logging in, include the token in the Authorization header.

```
Authorization: Bearer YOUR_TOKEN
```



## Roles

### Admin

- Manage Books
- Manage Categories
- View All Borrowings
- Delete Borrowings
- Manage Users

### User

- Borrow Books
- Return Books
- View Personal Borrowings
- Browse Books
- Browse Categories


## API Documentation

Swagger is available at

```
http://localhost:3000/api
```



##  Installation

Clone the repository

```bash
git clone https://github.com/AbdelshafyAli00/library_management.git
```

Move into the project

```bash
cd library-management
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=library_management

JWT_SECRET=your_secret
JWT_EXPIRES_IN=7d
```

Run the project

```bash
npm run start:dev
```



##  Main Endpoints

### Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |



### Books

| Method | Endpoint |
|---------|----------|
| GET | /books |
| GET | /books/:id |
| POST | /books |
| PATCH | /books/:id |
| DELETE | /books/:id |



### Categories

| Method | Endpoint |
|---------|----------|
| GET | /categories |
| GET | /categories/:id |
| POST | /categories |
| PATCH | /categories/:id |
| DELETE | /categories/:id |



### Borrowings

| Method | Endpoint |
|---------|----------|
| POST | /borrowings |
| PATCH | /borrowings/:id/return |
| GET | /borrowings/me |
| GET | /borrowings |
| GET | /borrowings/:id |
| DELETE | /borrowings/:id |


##  Security

- JWT Authentication
- Password Hashing
- Role-Based Authorization
- Validation Pipe
- Resource Authorization
- Transactions



