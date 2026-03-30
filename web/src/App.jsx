import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import KioskHome from './pages/KioskHome';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<KioskHome />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
