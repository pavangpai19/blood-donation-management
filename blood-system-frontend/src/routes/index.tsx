import { BrowserRouter, Routes, Route } from "react-router-dom";
import DonorDashboard from "../pages/DonorDashboard";
import HospitalDashboard from "../pages/HospitalDashboard";
import BloodBankDashboard from "../pages/BloodBankDashboard";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/donor" element={<DonorDashboard />} />
        <Route path="/hospital" element={<HospitalDashboard />} />
        <Route path="/bloodbank" element={<BloodBankDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}