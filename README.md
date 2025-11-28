# Employee Task Tracker

A modern, responsive web application for managing employee tasks with real-time status updates, priority management, and persistent data storage.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.18-38B2AC)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF)

## 🚀 Features

- **User Authentication**: Sign up/login with dynamic user names
- **Task Management**: Create, view, and update tasks with priority levels
- **Status Updates**: Click on any task card to cycle through statuses (Pending → In Progress → Completed)
- **Real-time Dashboard**: Live statistics showing total tasks, completion rate, and status breakdown
- **Data Persistence**: All tasks and changes saved to browser localStorage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Glassmorphism design with smooth animations and micro-interactions
- **Filter System**: Filter tasks by status using a modern segmented control

## 🛠️ Technologies Used

### Core Framework
- **React 19.2.0** - UI library for building component-based interfaces
- **React Router DOM 7.9.6** - Client-side routing and navigation

### Styling
- **Tailwind CSS 3.4.18** - Utility-first CSS framework
- **PostCSS 8.5.6** - CSS processing
- **Autoprefixer 10.4.22** - Automatic vendor prefixing

### Build Tools
- **Vite 7.2.4** - Fast build tool and development server
- **@vitejs/plugin-react 5.1.1** - React plugin for Vite

### Code Quality
- **ESLint 9.39.1** - JavaScript linting
- **eslint-plugin-react-hooks 7.0.1** - React Hooks linting rules
- **eslint-plugin-react-refresh 0.4.24** - React Refresh linting

### Fonts
- **Inter** - Modern, clean typeface from Google Fonts

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

## 🔧 Project Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/employee-task-tracker.git
cd employee-task-tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### 4. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### 5. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
POU ASSIGNMENT/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AddTaskForm.jsx  # Modal form for creating tasks
│   │   ├── Dashboard.jsx    # Statistics dashboard
│   │   ├── Layout.jsx       # Main layout wrapper
│   │   ├── TaskCard.jsx     # Individual task card
│   │   └── TaskList.jsx     # Task list with filtering
│   ├── context/
│   │   └── AuthContext.jsx  # Authentication context provider
│   ├── data/
│   │   └── mockData.js      # Initial mock data
│   ├── pages/
│   │   ├── LoginPage.jsx    # Login page
│   │   └── SignupPage.jsx   # Sign up page
│   ├── App.jsx              # Main application component
│   ├── index.css            # Global styles and Tailwind imports
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Project dependencies
├── tailwind.config.js       # Tailwind CSS configuration
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🎯 Key Assumptions Made

### 1. **No Backend/Database**
- The application uses **localStorage** to simulate a database
- All data is stored in the browser and persists across sessions
- No server-side authentication or API calls

### 2. **Mock Authentication**
- Login accepts any email/password combination
- User data is stored in localStorage with key `taskTrackerUser`
- Registered users are stored with key `taskTrackerRegisteredUsers`

### 3. **Task ID Generation**
- Task IDs are generated based on array length (`tasks.length + 1`)
- In a real application, this would be handled by a backend database

### 4. **Single User Session**
- The application is designed for single-user sessions
- No multi-user collaboration features

### 5. **Browser Compatibility**
- Modern browsers with localStorage support are required
- ES6+ JavaScript features are used

### 6. **Data Validation**
- Basic HTML5 form validation is used
- In production, more robust validation would be implemented

## 🎨 Design Decisions

### UI/UX
- **Glassmorphism**: Modern glass-card effects for a premium feel
- **Color Scheme**: Professional slate and indigo palette
- **Typography**: Inter font for clean, readable text
- **Animations**: Smooth transitions and micro-interactions for better UX

### State Management
- **React Context**: Used for authentication state
- **Local State**: Component-level state for UI interactions
- **localStorage**: Persistent storage for tasks and user data

### Component Architecture
- **Functional Components**: All components use React Hooks
- **JSDoc Comments**: Comprehensive documentation for all major components
- **Reusability**: Components designed to be modular and reusable

## 📱 Features in Detail

### Task Status Cycling
Click on any task card to cycle through statuses:
1. **Pending** (Gray badge)
2. **In Progress** (Amber badge)
3. **Completed** (Green badge)
4. Back to **Pending**

### Priority Levels
Tasks can have three priority levels:
- **High** (Red badge)
- **Medium** (Orange badge)
- **Low** (Blue badge)

### Filter System
Modern segmented control to filter tasks by:
- All tasks
- Pending only
- In Progress only
- Completed only

## 🔐 Authentication Flow

1. **Sign Up**: Create account with name, email, password
2. **Auto-login**: Automatically logged in after signup
3. **Login**: Use registered email to login
4. **Persistence**: User session saved to localStorage
5. **Logout**: Clear session and redirect to login

## 💾 Data Storage

### LocalStorage Keys
- `taskTrackerUser` - Current logged-in user
- `taskTrackerRegisteredUsers` - Array of registered users
- `taskTrackerTasks` - Array of all tasks

### Data Structure

**Task Object:**
```javascript
{
  id: number,
  title: string,
  description: string,
  status: "Pending" | "In Progress" | "Completed",
  priority: "High" | "Medium" | "Low",
  assigneeId: number,
  dueDate: string
}
```

**User Object:**
```javascript
{
  id: number,
  name: string,
  email: string,
  role: string,
  avatar: string
}
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Sign up with new account
- [ ] Login with existing account
- [ ] Add a new task
- [ ] Update task status by clicking
- [ ] Filter tasks by status
- [ ] Refresh page and verify data persists
- [ ] Test responsive design on different screen sizes

## 🚧 Future Enhancements

- Backend API integration
- Real-time collaboration
- Task assignment notifications
- Task editing and deletion
- Due date reminders
- Task search functionality
- Export tasks to CSV/PDF
- Dark mode toggle

## 📄 License

This project is created for educational purposes.

## 👤 Author

Your Name - [Your GitHub Profile](https://github.com/YOUR_USERNAME)

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Vite for the blazing-fast build tool
- Heroicons for the beautiful SVG icons
