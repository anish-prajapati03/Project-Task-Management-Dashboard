# 📊 Project & Task Management Dashboard

A modern web application built using **React + Tailwind CSS** to manage projects and tasks with a clean UI and scalable structure.

---

## 🚀 Features

### 📌 Dashboard

* Displays:

  * Total Projects
  * Total Tasks
  * Completed Tasks
  * Pending Tasks

---

### 📁 Projects Page

* List of projects (mock data via Axios)
* Each project shows:

  * Project Name
  * Description
  * Number of Tasks
  * Status (Active / Completed)
* Features:

  * Search projects
  * Filter by status
  * Sort by name and task count

---

### 📋 Task Management

* Tasks displayed in table format
* Fields:

  * Title
  * Status (Completed / Pending)
  * Assigned User
  * Due Date
* Features:

  * Mark task complete/incomplete
  * Search tasks
  * Filter by status
  * Pagination (6 per page)
  * Edit & Delete tasks

---

### ➕ Add / Edit Task

* Reusable modal form
* Fields:

  * Title (required)
  * Assigned User (dropdown)
  * Due Date
  * Status
* Includes validation with error messages

---

## 🛠️ Tech Stack

* React (Vite)
* Tailwind CSS
* React Router DOM
* Axios
* Context API + useReducer

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

---

## 📂 Folder Structure

```bash
dashboard/
│
├── public/
│
├── src/
│   ├── assets/                  # Static files (images, icons)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── Layout.jsx       # Sidebar & main layout
│   │   │
│   │   └── tasks/
│   │       └── TaskModal.jsx    # Add/Edit task modal
│   │
│   ├── context/
│   │   └── AppContext.jsx       # Global state (Context + Reducer)
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx        # Dashboard UI
│   │   ├── Projects.jsx         # Project listing page
│   │   └── Tasks.jsx            # Task management page
│   │
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   ├── index.css                # Tailwind styles
│   └── App.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🧠 State Management Approach

This project uses **React Context API + useReducer** for global state management.

### Why this approach?

* Avoids prop drilling
* Keeps state centralized
* Follows Redux-like pattern without extra libraries

### State Includes:

* Projects data
* Tasks data

### Key Operations:

* Add Task
* Edit Task
* Delete Task
* Toggle Task Status

### Persistence:

* Data is stored in **localStorage**
* Ensures data remains after page refresh

---

## 💡 Assumptions

* Mock data is used instead of a real backend
* Axios is used to simulate API calls
* No authentication system included
* Project focuses only on frontend functionality
* Tasks are stored locally (no database)

---

## 📈 Future Improvements

* Add charts & analytics (Recharts)
* Toast notifications
* Dark/Light theme toggle
* Backend integration (Node.js / Django)
* Authentication system

---

## 👨‍💻 Author

**Anish Prajapati**

---

## ⭐ Summary

This project demonstrates:

* Clean component structure
* Efficient state management
* Modern UI design
* Real-world frontend practices

---
