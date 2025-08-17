# Web Task Manager

A simple and modern web application to manage, track, and prioritize your daily tasks efficiently.

## Tech Stack
- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express, MongoDB

## Setup Instructions

### Backend
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your MongoDB connection string in `config/db.js` if needed.
4. Start the backend server:
   ```bash
    npx nodemon server.js
   ```
   The backend will typically run on `http://localhost:3001`.

### Frontend
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend will typically run on `http://localhost:5173`.

## Extra Features Implemented
- Task filtering (All, Completed, Incomplete)
- Edit and update tasks inline
- Responsive and modern UI
- Strike-through for completed tasks
- Display of task creation and update timestamps
- Tasks prioritized by creation time (most recent first)
- Improved spacing and layout for task details

## Known Issues
- No persistent authentication implemented
- Error handling is basic

---

## UI Images

![alt text](images/image.png)

![alt text](images/image-1.png)

Edit Task

![alt text](images/image-2.png)

Mark Task Complete

![alt text](images/image-3.png)

![alt text](images/image-4.png)

![alt text](images/image-5.png)

Delete Task

![alt text](images/image-6.png)

MongoDB

![alt text](images/image-7.png)


