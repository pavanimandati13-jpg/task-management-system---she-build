# Task Management System – SheBuild

A simple and efficient **Task Management System** developed to help users create, organize, update, track, and manage tasks effectively.

## 📌 Project Description

The Task Management System is a web application developed using Node.js, Express.js, and MongoDB. It provides RESTful API functionality to perform task-related operations and store task information in a database.

The project follows a modular backend structure with separate configuration, controllers, models, routes, and middleware directories.

## 🎯 Project Objectives

- Simplify task management.
- Create and maintain task records.
- Update and delete existing tasks.
- Store task information securely in MongoDB.
- Provide REST API endpoints for task operations.
- Test API functionality using Postman.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime environment |
| Express.js | Backend web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JavaScript | Application development |
| Postman | API testing |
| Git & GitHub | Version control |
| Render | Application deployment |
| Nodemon | Development server monitoring |

## 📂 Project Structure

```text
task-management-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## ✨ Features

- Create new tasks.
- Retrieve all tasks.
- Retrieve individual tasks.
- Update existing tasks.
- Delete tasks.
- MongoDB database integration.
- RESTful API architecture.
- Modular project organization.
- API testing using Postman.

## 🔄 CRUD Operations

CRUD stands for Create, Read, Update, and Delete. These operations allow users to manage task information.

| Operation | HTTP Method | Description |
|---|---|---|
| Create | POST | Add a new task |
| Read | GET | Retrieve all tasks |
| Read by ID | GET | Retrieve a specific task |
| Update | PUT | Modify an existing task |
| Delete | DELETE | Remove a task |

## 🧪 API Testing Using Postman

Postman is used to test and verify the REST API endpoints.

**Assumed API base URL:** `/api/tasks`

| Test Case | Method | Endpoint |
|---|---|---|
| Create Task | POST | `/api/tasks` |
| Get All Tasks | GET | `/api/tasks` |
| Get Task by ID | GET | `/api/tasks/:id` |
| Update Task | PUT | `/api/tasks/:id` |
| Delete Task | DELETE | `/api/tasks/:id` |

### Sample JSON Request

```json
{
  "title": "Complete Project",
  "description": "Complete the Task Management System",
  "status": "Pending"
}
```

### Postman Testing Procedure

1. Open Postman.
2. Enter the API endpoint.
3. Select the appropriate HTTP method.
4. For POST and PUT, select Body → raw → JSON.
5. Enter the JSON request data.
6. Click Send.
7. Verify the API response and status code.

## ⚙️ Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/pavanimandati13-jpg/task-management-system---she-build.git
```

### Step 2: Navigate to the Project

```bash
cd task-management-system---she-build
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

**Important:** Never share your database credentials or upload your `.env` file to GitHub.

### Step 5: Start the Development Server

```bash
npm run dev
```

The application runs locally at:

`http://localhost:5000`

## 🗄️ Database Configuration

MongoDB is used to store task information.

Database connection configuration:

`config/db.js`

Task model:

`models/Task.js`

## 🚀 Live Deployment

The application is deployed using Render.

**Live Application:**

https://task-management-system-she-build.onrender.com

## 🔗 GitHub Repository

https://github.com/pavanimandati13-jpg/task-management-system---she-build

## 📈 Future Enhancements

- User authentication and authorization.
- Task priority management.
- Task deadlines and reminders.
- Improved dashboard interface.
- Task filtering and searching.

## 👩‍💻 Project Information

**Project Name:** Task Management System

**Initiative:** SheBuild

**Category:** Web Development

**Backend:** Node.js and Express.js

**Database:** MongoDB

**API Testing:** Postman

**Deployment Platform:** Render

---

⭐ Thank you for visiting the Task Management System project!

**Developed as part of the SheBuild initiative.**
