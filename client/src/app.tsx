import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PermissionProvider } from "./context/PermissionContext";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/layout/ProtectedRoutes";

// Auth
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Admin
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminCourses from "./pages/admin/Courses";
import AdminReports from "./pages/admin/Reports";
import AdminAnnouncements from "./pages/admin/Announcements";
import AdminProfile from "./pages/admin/Profile";
import AdminAttendance from "./pages/admin/Attendance";

// Teacher
import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherClasses from "./pages/teacher/Classes";
import TeacherAssignments from "./pages/teacher/Assignments";
import TeacherReports from "./pages/teacher/Reports";
import TeacherProfile from "./pages/teacher/Profile";
import TeacherAttendance from "./pages/teacher/Attendance";
import TeacherGradebook from "./pages/teacher/Gradebook";
import TeacherMessages from "./pages/teacher/Messages";
import TeacherPerformanceDashboard from "./pages/teacher/PerformanceDashboard";

// Student
import StudentDashboard from "./pages/student/Dashboard";
import StudentCourses from "./pages/student/Courses";
import StudentAssignments from "./pages/student/Assignments";
import StudentGrades from "./pages/student/Grades";
import StudentProfile from "./pages/student/Profile";
import StudentFees from "./pages/student/Fees";
import StudentProgress from "./pages/student/Progress";
import StudentMessages from "./pages/student/Messages";

// Parent
import ParentProfile from "./pages/parent/Profile";
import ParentMessages from "./pages/parent/Messages";
import Settings from "./pages/Settings";

// Helper to get permissions for a role (static for now)
const rolePermissions: Record<string, string[]> = {
  admin: ["all"],
  teacher: ["view_students", "edit_grades", "attendance"],
  student: ["view_grades", "view_assignments"],
  parent: ["view_grades", "view_attendance"],
};

function AppWithPermissions() {
  const { user } = useAuth();
  const permissions = user ? rolePermissions[user.role] || [] : [];
  return (
    <PermissionProvider permissions={permissions}>
      <Router>
        <Routes>
          {/* Default route */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin */}
          <Route
            path="/admin/dashboard"
            element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>}
          />
          <Route
            path="/admin/users"
            element={<ProtectedRoute role="admin"><AdminUsers /></ProtectedRoute>}
          />
          <Route
            path="/admin/courses"
            element={<ProtectedRoute role="admin"><AdminCourses /></ProtectedRoute>}
          />
          <Route
            path="/admin/reports"
            element={<ProtectedRoute role="admin"><AdminReports /></ProtectedRoute>}
          />
          <Route
            path="/admin/announcements"
            element={<ProtectedRoute role="admin"><AdminAnnouncements /></ProtectedRoute>}
          />
          <Route
            path="/admin/profile"
            element={<ProtectedRoute role="admin"><AdminProfile /></ProtectedRoute>}
          />
          <Route
            path="/admin/attendance"
            element={<ProtectedRoute role="admin"><AdminAttendance /></ProtectedRoute>}
          />

          {/* Teacher */}
          <Route
            path="/teacher/dashboard"
            element={<ProtectedRoute role="teacher"><TeacherDashboard /></ProtectedRoute>}
          />
          <Route
            path="/teacher/classes"
            element={<ProtectedRoute role="teacher"><TeacherClasses /></ProtectedRoute>}
          />
          <Route
            path="/teacher/assignments"
            element={<ProtectedRoute role="teacher"><TeacherAssignments /></ProtectedRoute>}
          />
          <Route
            path="/teacher/reports"
            element={<ProtectedRoute role="teacher"><TeacherReports /></ProtectedRoute>}
          />
          <Route
            path="/teacher/profile"
            element={<ProtectedRoute role="teacher"><TeacherProfile /></ProtectedRoute>}
          />
          <Route
            path="/teacher/attendance"
            element={<ProtectedRoute role="teacher"><TeacherAttendance /></ProtectedRoute>}
          />
          <Route
            path="/teacher/gradebook"
            element={<ProtectedRoute role="teacher"><TeacherGradebook /></ProtectedRoute>}
          />
          <Route
            path="/teacher/messages"
            element={<ProtectedRoute role="teacher"><TeacherMessages /></ProtectedRoute>}
          />
          <Route
            path="/teacher/performance-dashboard"
            element={<ProtectedRoute role="teacher"><TeacherPerformanceDashboard /></ProtectedRoute>}
          />

          {/* Student */}
          <Route
            path="/student/dashboard"
            element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>}
          />
          <Route
            path="/student/courses"
            element={<ProtectedRoute role="student"><StudentCourses /></ProtectedRoute>}
          />
          <Route
            path="/student/assignments"
            element={<ProtectedRoute role="student"><StudentAssignments /></ProtectedRoute>}
          />
          <Route
            path="/student/grades"
            element={<ProtectedRoute role="student"><StudentGrades /></ProtectedRoute>}
          />
          <Route
            path="/student/profile"
            element={<ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>}
          />
          <Route
            path="/student/fees"
            element={<ProtectedRoute role="student"><StudentFees /></ProtectedRoute>}
          />
          <Route
            path="/student/progress"
            element={<ProtectedRoute role="student"><StudentProgress /></ProtectedRoute>}
          />
          <Route
            path="/student/messages"
            element={<ProtectedRoute role="student"><StudentMessages /></ProtectedRoute>}
          />

          {/* Parent */}
          <Route
            path="/parent/profile"
            element={<ProtectedRoute role="parent"><ParentProfile /></ProtectedRoute>}
          />
          <Route
            path="/parent/messages"
            element={<ProtectedRoute role="parent"><ParentMessages /></ProtectedRoute>}
          />

          {/* Settings (all roles) */}
          <Route
            path="/settings"
            element={<ProtectedRoute><Settings /></ProtectedRoute>}
          />
          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </PermissionProvider>
  );
}

// Wrap the app with AuthProvider at the root level
export default function App() {
  return (
    <AuthProvider>
      <AppWithPermissions />
    </AuthProvider>
  );
}