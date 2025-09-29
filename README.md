# Express TypeScript MySQL Project

A basic Express.js project setup with TypeScript and MySQL integration.

## Project Structure

```
src/
  ├── config/         # Configuration files
  ├── controllers/    # Route controllers
  ├── models/        # Database models
  ├── routes/        # Route definitions
  └── index.ts       # Application entry point
```

## Prerequisites

- Node.js (14.x or later)
- MySQL Server
- TypeScript

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with your configuration:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=auth_test
   PORT=3000
   ```
4. Create the database in MySQL:
   ```sql
   CREATE DATABASE auth_test;
   ```

## Available Scripts

- `npm run dev` - Start the development server with hot-reload
- `npm run build` - Build the TypeScript code
- `npm start` - Start the production server

## Development

The project uses the following tech stack:

- Express.js - Web framework
- TypeScript - Programming language
- MySQL2 - Database driver
- dotenv - Environment configuration
- nodemon - Development server
