# TaskFlow

TaskFlow is a MERN task-management project. It includes a React frontend with registration and login screens, a task dashboard interface, an Express API with JWT-based authentication, and MongoDB models for users and tasks.

## Features

- Register and log in with email and password.
- Hash user passwords with bcryptjs.
- Issue JWTs and protect the current-user endpoint.
- Validate user and task data with Mongoose schemas.
- Responsive React login and registration pages.
- - Create, view, edit and delete tasks.
- Set task priority (Low, Medium, High) and status (Pending, In Progress, Completed).
- Search tasks and filter by priority and status.
- Dashboard statistic cards: total, pending, in progress and completed tasks.

## Tech stack

- **Frontend:** React, Vite, React Router, Axios, plain CSS
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Authentication:** bcryptjs and JSON Web Tokens

## Architecture

```text
TaskFlow/
├── backend/
│   └── src/
│       ├── config/       # MongoDB connection
│       ├── controllers/  # Registration and login handlers
│       ├── middleware/   # JWT protection and API error responses
│       ├── models/       # User and Task schemas
│       ├── routes/       # Authentication endpoints
│       └── server.js     # Express app and API entry point
├── frontend/
│   └── src/
│       ├── components/   # Shared layout, navigation, and task UI components
│       ├── context/      # Authentication state and session restoration
│       ├── pages/        # Login, registration, and dashboard
│       ├── services/     # Axios API client and task endpoint service
│       ├── App.jsx       # Frontend routes
│       └── styles.css    # Responsive plain CSS
└── screenshots/          # Project screenshots
```

The React app sends HTTP requests through Axios to the Express API. The API handles registration and login, signs JWTs, and uses middleware to authenticate protected requests. Mongoose connects the API to MongoDB and defines the user and task document schemas.

## Installation and running

### Backend

1. Install backend dependencies:

   ```sh
   npm install --prefix backend
   ```

2. Copy `backend/.env.example` to `backend/.env` and set your values:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=replace_with_a_long_random_secret
   JWT_EXPIRES_IN=1d
   ```

   Keep `.env` files private and never commit real credentials.

3. Start the API:

   ```sh
   npm run dev --prefix backend
   ```

   The API listens on `http://localhost:5000` by default.

### Frontend

1. Install frontend dependencies:

   ```sh
   npm install --prefix frontend
   ```

2. Optionally copy `frontend/.env.example` to `frontend/.env` and configure the API base URL:

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. Start the Vite development server:

   ```sh
   npm run dev --prefix frontend
   ```

   Open the local URL printed by Vite.

## API endpoints

All paths below are relative to `http://localhost:5000`. Protected endpoints require `Authorization: Bearer <token>`.

| Method | Path | Auth required | Description |
|---|---|---:|---|
| GET | `/api/health` | No | Check that the API is responding. |
| POST | `/api/auth/register` | No | Create an account and return a JWT and public user details. |
| POST | `/api/auth/login` | No | Authenticate an account and return a JWT and public user details. |
| GET | `/api/auth/me` | Yes | Return the authenticated user's public details. |
| POST | `/api/tasks` | Yes | Create a task for the logged-in user. |
| GET | `/api/tasks` | Yes | List your tasks. Optional query params: `search`, `priority`, `status`. |
| GET | `/api/tasks/stats` | Yes | Return total, pending, in-progress and completed counts. |
| GET | `/api/tasks/:id` | Yes | Get one of your tasks. |
| PUT | `/api/tasks/:id` | Yes | Update a task. |
| DELETE | `/api/tasks/:id` | Yes | Delete a task. |



## Known limitations

- Task lists are not paginated.
- Users cannot reset a forgotten password.
- No automated test suite is configured yet.
- MongoDB Atlas or another reachable MongoDB instance must be configured before the backend can start.

## Screenshots

Add screenshots to the `screenshots/` directory and update these placeholders:

![Login page](screenshots/login.png)

![Registration page](screenshots/register.png)

![Dashboard](screenshots/dashboard.png)

## Code0 Development Experience

## Code0 Development Experience

I used the Code0 VS Code extension for most of the implementation. It inspects the project, proposes a plan, and writes code once I approve the plan. I wrote the prompts, approved each plan, and tested every feature myself, because Code0 mostly ran only syntax checks and builds.

### 1. Express server setup
- **Task:** Set up the backend entry point.
- **How Code0 helped:** It inspected the project, added the `start` and `dev` scripts, created `server.js` with a `/api/health` route and a JSON 404 handler, and set up `.env.example`.
- **What I verified:** I ran `npm run dev`, checked the health endpoint and confirmed `.env` was ignored by Git. I also found and removed duplicate folders created at the wrong level.
- **Outcome:** The server ran and the structure was cleaned up.

### 2. MongoDB Atlas connection
- **Task:** Connect the backend to Atlas and start the server only after a successful connection.
- **How Code0 helped:** It wrote `config/db.js` with a missing-URI check and error handling, and gated `app.listen` on the connection.
- **What I verified:** I created the Atlas cluster and user myself and confirmed the server logged a successful connection before listening.
- **Outcome:** The backend connects to Atlas.

### 3. Authentication
- **Task:** Registration, login, password hashing, JWTs, protected routes and a global error handler.
- **How Code0 helped:** It wrote the User model hooks, the auth controller and routes, `protect` middleware and the error middleware. When a checkout was missing the auth files, it found the earlier commit and restored them.
- **What I verified:** I tested register and login against Atlas and [your tests: duplicate email / wrong password / empty body / `/me` with and without a token]. Code0 itself ran only syntax checks.
- **Outcome:** Auth works, and malformed JSON now returns a clean JSON error instead of a stack trace.

### 4. Task APIs
- **Task:** Task CRUD with search, filters and statistics, scoped per user.
- **How Code0 helped:** It wrote the controller and routes.
- **What I verified:** I ran a PowerShell test script covering create, filtered list, stats, update, an invalid filter (400), an invalid id (400) and no token (401). [Add whether you tested another user getting 404.] When the commit went missing from `main`, I located it with `git log`, merged it and confirmed the routes were mounted.
- **Outcome:** All the tested cases returned the expected results.

### 5. React frontend
- **Task:** The Vite app, auth pages, dashboard, task cards and form.
- **How Code0 helped:** It generated the structure, auth context, protected routes, task service, dashboard with stat cards, search and filters, and the create and edit form.
- **What I verified:** Its permissions did not allow installing packages, so I ran `npm install` and `npm run build` myself and tested [register, login, session on refresh, task create, edit, delete, search and filters] in the browser.
- **Outcome:** The frontend works with the backend.

### Reflection
Code0 was most useful for scaffolding and consistent structure. Its limits were command permissions, branch handling and a daily tool-call limit, which meant I did the Git merges, installs and testing myself. I can explain every file in the project.
