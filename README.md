# Employee Management System (MERN)

A full-stack Employee Management System built using the MERN stack with MongoDB Atlas integration. The application allows users to manage employee records through CRUD operations with a responsive React dashboard.

## Features

- Add new employees
- View all employee records
- Update employee details
- Delete employee records
- Search employees
- Store employee data in MongoDB Atlas
- REST API using Node.js and Express.js
- Responsive React frontend
- Dashboard for employee management

## Tech Stack

**Frontend**
- React.js
- Vite
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- MongoDB Atlas
- Mongoose

## Project Structure

```text
EmployeeSystem/
├── backend/
│   ├── models/
│   │   └── Employee.js
│   ├── routes/
│   │   └── employeeRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YashwithaVuradi/EmployeeSystem-MERN-Atlas.git
cd EmployeeSystem-MERN-Atlas
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Start the backend:

```bash
npm start
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| POST | `/api/employees` | Add a new employee |
| PUT | `/api/employees/:id` | Update employee details |
| DELETE | `/api/employees/:id` | Delete an employee |

## Database

MongoDB Atlas is used as the cloud database to store employee information such as name, email, department, and salary.

## Learning Outcomes
