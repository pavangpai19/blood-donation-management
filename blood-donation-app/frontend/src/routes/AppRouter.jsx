import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard/Dashboard';
import FindBlood from '../pages/FindBlood/FindBlood';
import LocalDonors from '../pages/LocalDonors/LocalDonors';
import Hospitals from '../pages/Hospitals/Hospitals';
import Donate from '../pages/Donate/Donate';
import Track from '../pages/Track/Track';
import LoginPage from '../pages/Auth/LoginPage';
import RegisterPage from '../pages/Auth/RegisterPage';
import DonorDashboard from '../pages/DonorDashboard/DonorDashboard';
import HospitalDashboard from '../pages/HospitalDashboard/HospitalDashboard';
import BloodBankDashboard from '../pages/BloodBankDashboard/BloodBankDashboard';
import AdminDashboard from '../pages/AdminDashboard/AdminDashboard';
import ProtectedRoute from '../components/ProtectedRoute';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes — no layout */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main app — with layout */}
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="find-blood" element={<FindBlood />} />
          <Route path="local-donors" element={<LocalDonors />} />
          <Route path="hospitals" element={<Hospitals />} />
          <Route path="donate" element={<Donate />} />
          <Route path="track" element={<Track />} />

          {/* Role-based dashboards */}
          <Route path="dashboard/donor" element={
            <ProtectedRoute allowedRoles={['donor']}>
              <DonorDashboard />
            </ProtectedRoute>
          } />
          <Route path="dashboard/hospital" element={
            <ProtectedRoute allowedRoles={['hospital']}>
              <HospitalDashboard />
            </ProtectedRoute>
          } />
          <Route path="dashboard/bloodbank" element={
            <ProtectedRoute allowedRoles={['bloodbank']}>
              <BloodBankDashboard />
            </ProtectedRoute>
          } />
          <Route path="dashboard/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
