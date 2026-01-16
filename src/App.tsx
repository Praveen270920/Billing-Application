import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import DashboardLayout from './layouts/DashboardLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route 
          path="/billing" 
          element={
            <DashboardLayout pageTitle="Billing">
              <div className="p-6">Billing Page - Coming Soon</div>
            </DashboardLayout>
          } 
        />
        <Route 
          path="/products" 
          element={
            <DashboardLayout pageTitle="Products">
              <div className="p-6">Products Page - Coming Soon</div>
            </DashboardLayout>
          } 
        />
        <Route 
          path="/reports" 
          element={
            <DashboardLayout pageTitle="Reports">
              <div className="p-6">Reports Page - Coming Soon</div>
            </DashboardLayout>
          } 
        />
        <Route 
          path="/backup" 
          element={
            <DashboardLayout pageTitle="Backup">
              <div className="p-6">Backup Page - Coming Soon</div>
            </DashboardLayout>
          } 
        />
        <Route 
          path="/settings" 
          element={
            <DashboardLayout pageTitle="Settings">
              <div className="p-6">Settings Page - Coming Soon</div>
            </DashboardLayout>
          } 
        />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;

