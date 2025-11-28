import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import { employees, initialTasks } from './data/mockData';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const DashboardPage = () => {
  // Load tasks from localStorage on mount, fallback to initialTasks
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('taskTrackerTasks');
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('taskTrackerTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask) => {
    setTasks([...tasks, { ...newTask, id: tasks.length + 1 }]);
    setIsModalOpen(false);
  };

  const updateTaskStatus = (taskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        // Cycle through statuses: Pending → In Progress → Completed → Pending
        const statusCycle = {
          'Pending': 'In Progress',
          'In Progress': 'Completed',
          'Completed': 'Pending'
        };
        return { ...task, status: statusCycle[task.status] };
      }
      return task;
    }));
  };

  return (
    <Layout>
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Dashboard</h2>
          <Dashboard tasks={tasks} />
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-800">Tasks</h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:shadow-lg hover:shadow-indigo-500/30 text-white px-5 py-2.5 rounded-xl font-semibold transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add Task
            </button>
          </div>
          <TaskList tasks={tasks} employees={employees} onUpdateStatus={updateTaskStatus} />
        </section>
      </div>

      {isModalOpen && (
        <AddTaskForm
          employees={employees}
          onAdd={addTask}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
