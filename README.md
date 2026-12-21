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

TO BE FILLED BY ME
