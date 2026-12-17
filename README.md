# Secured Authentication System

An authentication system with user signup, login, JWT-based protected routes, and a simple frontend.

## Features

- Create an account with a hashed password
- Log in and receive a JWT
- Access a protected profile route
- Simple signup, login, profile, and logout interface

## Tech Stack

- Node.js and Express
- MongoDB and Mongoose
- JWT
- bcrypt
- HTML, CSS, and JavaScript

## Getting Started

```bash
npm install
node index.js
```

The server runs at `http://localhost:3000`. Open `index.html` in a browser to use the frontend.

## API Routes

- `POST /signup` - Create a user
- `POST /login` - Authenticate and return a JWT
- `GET /profile` - Access the protected profile route using the JWT

Before running the project, configure the MongoDB connection and JWT secret used in the server files.
