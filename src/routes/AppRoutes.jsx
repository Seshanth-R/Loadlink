import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Authentication from '../pages/auth/Authentication'
import Dashboard from '../pages/merchant/Dashboard'
import ForgotPassword from '../pages/auth/ForgotPassword'
import OtpVerification from '../pages/auth/OtpVerification'
import ResetPassword from '../pages/auth/ResetPassword'
import WelcomeSelection from '../pages/auth/WelcomeSelection'
import TransporterDashboard from '../pages/transporter/Dashboard'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomeSelection />} />
        <Route path="/auth" element={<Authentication />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/register" element={<Navigate to="/" replace />} />
        <Route path="/merchant/dashboard" element={<Dashboard />} />
        <Route path="/transporter/dashboard" element={<TransporterDashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<OtpVerification />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
