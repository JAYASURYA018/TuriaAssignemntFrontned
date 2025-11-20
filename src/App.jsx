import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddClient from './pages/AddClient';
import ClientView from './pages/ClientView';
import EditClient from './pages/EditClient';
import api from './services/api';
import { Toaster } from "react-hot-toast";

function Protected({ children }) {
  const loggedIn = localStorage.getItem('loggedIn') === 'true';
  return loggedIn ? children : <Navigate to="/" replace />;
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.request('/auth/status')
      .then(res => {
        if (res.loggedIn) localStorage.setItem('loggedIn', 'true');
        else localStorage.removeItem('loggedIn');
      })
      .catch(() => localStorage.removeItem('loggedIn'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      
      <Toaster position="top-right" toastOptions={{ duration: 2500 }} />

      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={<Protected><Dashboard /></Protected>}
        />

        <Route
          path="/clients/new"
          element={<Protected><AddClient /></Protected>}
        />

        <Route
          path="/clients/:id"
          element={<Protected><ClientView /></Protected>}
        />

        <Route
          path="/clients/:id/edit"
          element={<Protected><EditClient /></Protected>}
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
