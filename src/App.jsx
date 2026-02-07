import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import StudentLogin from './pages/auth/StudentLogin';
import StudentSignup from './pages/auth/StudentSignup';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import CoursePage from './pages/course/CoursePage';
import MentorDashboard from './pages/mentor/MentorDashboard';
import MentorCourses from './pages/mentor/MentorCourses';
import MentorStudents from './pages/mentor/MentorStudents';
import MentorAnalytics from './pages/mentor/MentorAnalytics';
import './index.css';

// Protected Route Component with Role Check
function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If role is specified, check if user matches
  if (role && user.role !== role) {
    // Redirect to appropriate dashboard based on actual role
    if (user.role === 'mentor') return <Navigate to="/mentor/dashboard" replace />;
    if (user.role === 'student') return <Navigate to="/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<StudentLogin />} />
          <Route path="/signup" element={<StudentSignup />} />

          {/* Student Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/course/:courseId"
            element={
              <ProtectedRoute role="student">
                <CoursePage />
              </ProtectedRoute>
            }
          />

          {/* Mentor Routes */}
          <Route
            path="/mentor/dashboard"
            element={
              <ProtectedRoute role="mentor">
                <MentorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mentor/courses"
            element={
              <ProtectedRoute role="mentor">
                <MentorCourses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mentor/students"
            element={
              <ProtectedRoute role="mentor">
                <MentorStudents />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mentor/analytics"
            element={
              <ProtectedRoute role="mentor">
                <MentorAnalytics />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
