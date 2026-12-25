Authentication API

A REST API I built with Node.js, Express and PostgreSQL. Users can register, log in, log out and see their own account. Passwords are hashed and the login returns a JWT token that is needed to reach the protected routes. The goal of the project is working with user management and security (password hashing, JWT authentication, authorization and middleware). The data is stored in a PostgreSQL database, so it stays after the server restarts.

Endpoints

Auth routes start with /auth and admin routes start with /admin

* Auth: POST /auth/register, POST /auth/login, GET /auth/me, POST /auth/logout
* Admin: GET /admin/users

Features

Passwords are hashed with bcrypt before they are saved and are never returned by the API. The login returns a JWT that contains only the user id and role, and it must be sent in the header as Authorization: Bearer <token> to reach /auth/me, /auth/logout and the admin routes. An authenticate middleware checks the token and a requireRole middleware allows only admins to use /admin/users. Logout saves the token id in a revoked_token table, so the same token is rejected after logout. The role cannot be chosen at registration, every new user is a normal user. Wrong email and wrong password return the same error so nobody can find out which emails exist. The API returns a message with the right status code if the input is invalid (400), the token is missing, invalid, expired or revoked or the login is wrong (401), the user is not an admin (403), the user is not found (404), or the email already exists (409). All errors are handled in one place. The code is split into routes, middleware, controllers, services, utils and a repo folder for the SQL. The tables are created with migrations.

Built with

Node.js, Express and PostgreSQL (using the pg library), bcrypt, jsonwebtoken, validator and node-pg-migrate.

Installation

You need Node.js, npm and PostgreSQL installed. Clone the repo, run npm install, and create a database called authdb. Create a file called .env in the root of the project by copying .env.example and fill in PORT, DATABASE_URL, JWT_SECRET and JWT_EXPIRES_IN. Create the tables by running npm run migrate:up. Start the server by running npm run dev. Use Postman to try the endpoints: register, then log in, then copy the token and send it as a Bearer token to /auth/me. To test the admin route, make a registered user an admin with this SQL and log in again to get a new token: UPDATE users SET role = 'admin' WHERE email = 'your-email';
