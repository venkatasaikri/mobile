# Task Management Application

A full-stack Task Management application featuring a Next.js (App Router) frontend and a NestJS (Express + MongoDB) backend. 

## Features
- **User Authentication**: JWT-based auth via Passport.
- **Task Management**: Full CRUD operations for tasks.
- **Filtering & Pagination**: Dashboard allows filtering by status, priority, and includes server-side pagination.
- **Integrations**:
  - **Email**: Send emails on task creation and completion using Nodemailer (configured for Ethereal email).
  - **File Uploads**: Attach files to tasks via Cloudinary.
  - **Weather**: Display current weather for task locations via OpenWeatherMap API.

## Architecture Notes
- **Backend (NestJS)**: Enforces strict typing with DTO validation (`class-validator`), guards for protected routes, and centralized error handling (built-in exception filters). Database schemas use Mongoose.
- **Frontend (Next.js)**: Utilizes React Query for data fetching, caching, and state management. Styling uses a modern glassmorphism aesthetic with Vanilla CSS variables and micro-animations.

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally (default: `mongodb://localhost:27017/task-manager`) or via Atlas.

### 2. Backend Setup
1. Navigate to the `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. The `.env` file is already created from `.env.example` format (ensure you add valid Cloudinary keys if testing uploads):
   ```env
   PORT=3001
   MONGODB_URI=mongodb://localhost:27017/task-manager
   JWT_SECRET=supersecret_jwt_key
   EMAIL_HOST=smtp.ethereal.email
   EMAIL_PORT=587
   EMAIL_USER=your_ethereal_user
   EMAIL_PASS=your_ethereal_password
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=
   ```
4. Start the server: `npm run start:dev`

### 3. Frontend Setup
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. The `.env.local` file is present:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001
   NEXT_PUBLIC_WEATHER_API_KEY=your_openweathermap_api_key
   ```
4. Start the app: `npm run dev`

### 4. Usage
Open `http://localhost:3000` in your browser. Register an account, log in, and start managing tasks!
