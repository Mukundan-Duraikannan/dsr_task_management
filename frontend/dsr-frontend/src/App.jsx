import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import EmployeeDashboard from './components/EmployeeDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import './App.css';

// A wrapper to protect routes based on login status and role
function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    // If they are logged in but wrong role, send them to their own dashboard
    return <Navigate to={`/${role}`} replace />;
  }

  return children;
}

function App() {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login"; // Force a full reload to clear states
  };

  return (
    <Router>
      {/* We can show a logout button globally if they are logged in */}
      {localStorage.getItem('token') && (
        <button 
          onClick={handleLogout} 
          style={{position: 'absolute', top: 10, right: 20, padding: '10px', cursor: 'pointer', zIndex: 1000}}
        >
          Logout
        </button>
      )}

      <Routes>
        {/* Default route redirects to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        <Route path="/login" element={<Login />} />

        {/* Employee Routes */}
        <Route 
          path="/employee" 
          element={
            <ProtectedRoute allowedRole="employee">
              <EmployeeDashboard token={localStorage.getItem('token')} />
            </ProtectedRoute>
          } 
        />

        {/* Manager Routes */}
        <Route 
          path="/manager" 
          element={
            <ProtectedRoute allowedRole="manager">
              <ManagerDashboard token={localStorage.getItem('token')} />
            </ProtectedRoute>
          } 
        />

        {/* Catch-all route for bad URLs */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;