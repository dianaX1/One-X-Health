import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AppProvider } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Landing } from './pages/Landing';
import { Nutrition } from './pages/Nutrition';
import { Placeholder } from './pages/Placeholder';

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div className="min-h-screen bg-obsidian flex items-center justify-center text-gold">Loading local profile…</div>;
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  return children;
};

const ProtectedLayout = () => (
  <ProtectedRoute>
    <Layout>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/fitness" element={<Placeholder />} />
        <Route path="/sleep" element={<Placeholder />} />
        <Route path="/hydration" element={<Placeholder />} />
        <Route path="/body" element={<Placeholder />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Layout>
  </ProtectedRoute>
);

const App: React.FC = () => (
  <AuthProvider>
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/*" element={<ProtectedLayout />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  </AuthProvider>
);

export default App;
