import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './store/auth';
import { Layout } from './components/Layout';
import { Toaster } from './components/ui/sonner';

// Pages
import Home from './pages/Home';
import AuthPage from './pages/Auth';
import ResidentDashboard from './pages/ResidentDashboard';
import ProprietorDashboard from './pages/ProprietorDashboard';
import CreateListing from './pages/CreateListing';
import AdminDashboard from './pages/AdminDashboard';

const ProtectedRoute = ({ children, roles }: { children: React.ReactNode; roles?: string[] }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;

  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<AuthPage />} />
        
        <Route path="/resident" element={
          <ProtectedRoute roles={['resident', 'admin']}>
            <ResidentDashboard />
          </ProtectedRoute>
        } />

        <Route path="/proprietor" element={
          <ProtectedRoute roles={['proprietor']}>
            <ProprietorDashboard />
          </ProtectedRoute>
        } />

        <Route path="/proprietor/new" element={
          <ProtectedRoute roles={['proprietor']}>
            <CreateListing />
          </ProtectedRoute>
        } />

        <Route path="/admin" element={
          <ProtectedRoute roles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster position="top-center" richColors />
      </Router>
    </AuthProvider>
  );
}

export default App;