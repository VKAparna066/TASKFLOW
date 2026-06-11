# TaskFlow - Task Management Application

TaskFlow is a full-stack task management web application that allows users to create, manage, update, and track tasks efficiently. The application provides secure user authentication, task CRUD operations, and a responsive interface that works seamlessly across desktop and mobile devices.

## Features

### Authentication & Authorization
- User Registration
- User Login & Logout
- Secure Authentication
- Protected Routes

### Task Management
- Create Tasks
- View Tasks
- Update Tasks
- Delete Tasks
- Track Task Status

### Responsive Design
- Mobile-Friendly UI
- Desktop Compatibility
- Modern User Experience

### Optional Enhancements
- Real-Time Task Updates using WebSockets
- Task Prioritization
- Due Dates & Reminders
- Search & Filter Tasks

---

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB (Recommended)

### Authentication
- JWT (JSON Web Tokens)
- bcrypt.js

---

## Project Structure

```
TASKFLOW/
│
├── index.html
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/VKAparna066/TASKFLOW.git
cd TASKFLOW
```

### Install Dependencies

```bash
npm install
```

### Start the Server

```bash
node server.js
```

The application will run on:

```bash
http://localhost:3000
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | /register | Register a new user |
| POST | /login | Login user |

### Tasks

| Method | Endpoint | Description |
|----------|----------|-------------|
| GET | /tasks | Get all tasks |
| POST | /tasks | Create a new task |
| PUT | /tasks/:id | Update task |
| DELETE | /tasks/:id | Delete task |

---

## Screenshots

Add application screenshots here after deployment.

---

## Future Improvements

- Real-time collaboration
- Task categories
- Team workspaces
- Email notifications
- Analytics Dashboard

---

## Learning Outcomes

This project demonstrates:

- Full-stack application development
- RESTful API design
- User authentication and authorization
- CRUD operations
- Client-server communication
- Responsive web design
- Dynamic data handling

---

## Author

**V K Aparna**

GitHub: https://github.com/VKAparna066

---

## License

This project is developed for educational and internship assessment purposes.
