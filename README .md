# To-Do List App

A full-stack To-Do List application. The backend is a REST API built with Node.js, Express and MongoDB (Mongoose), and the frontend is a React app that consumes it.

## Tech Stack

- **Backend:** Node.js, Express 5, Mongoose, dotenv, cors, nodemon
- **Database:** MongoDB Atlas (free M0 cluster)
- **Frontend:** React
- **Testing:** Postman

## Project Structure

```
Todo-Assignment-8/
├── frontend/                  # React app
└── backend/
    ├── config/db.js           # MongoDB connection
    ├── models/Todo.js         # Mongoose schema
    ├── services/todoServices.js       # Database logic
    ├── controllers/todoController.js  # Request/response handling + validation
    ├── routes/todoRoutes.js           # API routes
    ├── middleware/errorHandler.js     # Central error handler
    └── server.js              # App entry point
```

Each request flows through: **Route → Controller → Service → Model → MongoDB**.

## Setup and Run

### Prerequisites

- Node.js (v18 or later) and npm
- A MongoDB Atlas account with a cluster, a database user, and your IP allowed under **Network Access**

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Todo-Assignment-8
```

### 2. Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder (see **Environment Variables** below), then start the server:

```bash
npm run dev
```

The terminal should show `Server running on http://localhost:5000` and `MongoDB connected`.

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

If your frontend was created with Vite, use `npm run dev` instead. Check the `scripts` section of `frontend/package.json`.

## Environment Variables

Create `backend/.env` with:

```
PORT=5000
MONGO_URI=mongodb+srv://<db_username>:<db_password>@<cluster>.mongodb.net/todoDB
```

| Variable    | Description                                                              |
|-------------|--------------------------------------------------------------------------|
| `PORT`      | Port the server runs on (defaults to 5000 if not set)                    |
| `MONGO_URI` | MongoDB Atlas connection string. Replace the username, password and cluster, and keep `/todoDB` at the end. |

The `.env` file is listed in `.gitignore` and is never committed. When deploying (for example on Render), add the same variables in the host's environment settings.

## API Endpoints

Base URL: `http://localhost:5000/api/todos`

| Method | Endpoint | Description       | Success |
|--------|----------|-------------------|---------|
| POST   | `/`      | Create a todo     | 201     |
| GET    | `/`      | Get all todos     | 200     |
| GET    | `/:id`   | Get a todo by id  | 200     |
| PUT    | `/:id`   | Update a todo     | 200     |
| DELETE | `/:id`   | Delete a todo     | 200     |

Todo fields: `title` (required), `description` (optional), `completed` (defaults to `false`), plus automatic `createdAt` and `updatedAt`.

Every response uses the same shape:

```json
{
  "success": true,
  "message": "Todo created successfully",
  "data": { }
}
```

### Validation and error responses

| Case                                  | Status | Message                          |
|---------------------------------------|--------|----------------------------------|
| Missing or empty `title` on create    | 400    | Title is required                |
| Empty body on update                  | 400    | Please provide data to update    |
| Invalid id format (e.g. `/abc`)       | 400    | Invalid todo id                  |
| Todo not found                        | 404    | Todo not found                   |
| Unexpected server error               | 500    | Something went wrong             |

## Testing with Postman

All endpoints were tested in Postman with `http://localhost:5000/api/todos`. For POST and PUT requests, set **Body → raw → JSON**.

1. Create a todo with a valid title (201) and with an empty title (400).
2. Get all todos and get one todo by a valid id (200).
3. Get a todo with an invalid id such as `abc` (400) and with a non-existent id (404).
4. Update a todo with valid data (200) and with an empty body (400).
5. Delete a todo (200), then delete it again (404).

## Challenges Faced and How I Solved Them

1. **`querySrv ECONNREFUSED` when connecting to Atlas.** My network's DNS refused the lookup for the `mongodb+srv://` address. I fixed it by setting Google DNS in code (`dns.setServers(["8.8.8.8", "1.1.1.1"])`) at the top of `server.js`.

2. **"Could not connect to any servers in your MongoDB Atlas cluster."** Atlas was blocking my current IP address. I added `0.0.0.0/0` under **Network Access** and turned off the "temporary entry" option so it wouldn't expire.

3. **`Cannot find module 'express'`.** The packages had not been installed in the `backend` folder. Running `npm install express mongoose dotenv cors` there fixed it.

4. **`Schema is not a constructor`.** I had destructured `Schema` from `mongoose.Schema` instead of using `const Schema = mongoose.Schema;`. Correcting that line fixed the model.

5. **`... is not defined` errors between layers.** The function names in the routes, controller and service did not match (for example `createTodos` vs `createTodo`). I used the same names in all three layers, and small typos such as `REQUIRE` instead of `require` were fixed the same way.

6. **Keeping the code simple.** My first version had extra features beyond the assignment, such as search, PATCH, and a custom error class. I removed them and kept inline validation in the controllers plus one small error-handler middleware, which made the code easier to read and debug.

7. **Postman errors.** Using `https://` instead of `http://` for a local server gave an SSL error, and leaving the `<id>` placeholder in the URL returned "Invalid todo id". I used `http://localhost:5000` and pasted a real `_id` copied from a GET response.

8. **Protecting secrets.** Because the database password lives in `.env`, I added `.env` and `node_modules` to `.gitignore` before the first commit so no credentials are pushed to GitHub.
