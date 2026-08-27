import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { PublicLayout } from './components/layouts/PublicLayout';
import { AuthShell } from './components/layouts/AuthShell';

import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';
import { ForgotPasswordPage } from './pages/public/ForgotPasswordPage';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminDepartments } from './pages/admin/AdminDepartments';
import { AdminExecutives } from './pages/admin/AdminExecutives';
import { AdminStudents } from './pages/admin/AdminStudents';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminSettings } from './pages/admin/AdminSettings';

import { ExecDashboard } from './pages/executive/ExecDashboard';
import { ExecStudents } from './pages/executive/ExecStudents';
import { ExecDues } from './pages/executive/ExecDues';
import { ExecPayments } from './pages/executive/ExecPayments';
import { ExecReports } from './pages/executive/ExecReports';
import { ExecAnnouncements } from './pages/executive/ExecAnnouncements';
import { ProfilePage } from './pages/executive/ProfilePage';

import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentDues } from './pages/student/StudentDues';
import { StudentPayments } from './pages/student/StudentPayments';
import { StudentReceipts } from './pages/student/StudentReceipts';
import { StudentAnnouncements } from './pages/student/StudentAnnouncements';
import { DashboardLayout } from './components/layouts/DashboardLayout';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
          </Route>
          <Route element={<AuthShell />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          {/* Super Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={['super_admin']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="departments" element={<AdminDepartments />} />
            <Route path="executives" element={<AdminExecutives />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          {/* Executive */}
          <Route
            path="/exec"
            element={
              <ProtectedRoute roles={['executive']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<ExecDashboard />} />
            <Route path="students" element={<ExecStudents />} />
            <Route path="dues" element={<ExecDues />} />
            <Route path="payments" element={<ExecPayments />} />
            <Route path="reports" element={<ExecReports />} />
            <Route path="announcements" element={<ExecAnnouncements />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route index element={<Navigate to="/exec/dashboard" replace />} />
          </Route>

          {/* Student */}
          <Route
            path="/student"
            element={
              <ProtectedRoute roles={['student']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="dues" element={<StudentDues />} />
            <Route path="payments" element={<StudentPayments />} />
            <Route path="receipts" element={<StudentReceipts />} />
            <Route path="announcements" element={<StudentAnnouncements />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route index element={<Navigate to="/student/dashboard" replace />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
