import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Authentication from '../pages/auth/Authentication'
import Dashboard from '../pages/merchant/Dashboard'
import MerchantLayout from '../pages/merchant/MerchantLayout'
import { BookingDetailsPage, BookingPage, BookingsPage, SearchCargoPage, ShipmentDetailsPage, ShipmentsPage, TrackingPage, TransporterDetailsPage } from '../pages/merchant/MerchantPages'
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
        <Route path="/merchant" element={<MerchantLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="search-cargo" element={<SearchCargoPage />} />
          <Route path="search-cargo/:id" element={<TransporterDetailsPage />} />
          <Route path="book/:id" element={<BookingPage />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="bookings/:id" element={<BookingDetailsPage />} />
          <Route path="shipments" element={<ShipmentsPage />} />
          <Route path="shipments/:id" element={<ShipmentDetailsPage />} />
          <Route path="tracking" element={<TrackingPage />} />
        </Route>
        <Route path="/transporter/dashboard" element={<TransporterDashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<OtpVerification />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
