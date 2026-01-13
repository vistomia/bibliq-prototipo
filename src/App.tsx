import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { ClientDashboard } from './components/client/ClientDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { OwnerDashboard } from './components/owner/OwnerDashboard';
import { UserRole } from './utils/mockData';
// Protected Route Wrapper
function ProtectedRoute({
  children,
  allowedRoles
}: {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}) {
  const {
    currentUser,
    isAuthenticated
  } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  if (currentUser && !allowedRoles.includes(currentUser.role)) {
    // Redirect to their appropriate dashboard if they try to access wrong one
    if (currentUser.role === 'CLIENT') return <Navigate to="/client" replace />;
    if (currentUser.role === 'ADMIN') return <Navigate to="/admin" replace />;
    if (currentUser.role === 'OWNER') return <Navigate to="/owner" replace />;
  }
  return <>{children}</>;
}
export function App() {
  return <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />

          <Route path="/client/*" element={<ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientDashboard />
              </ProtectedRoute>} />

          <Route path="/admin/*" element={<ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>} />

          <Route path="/owner/*" element={<ProtectedRoute allowedRoles={['OWNER']}>
                <OwnerDashboard />
              </ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>;
}