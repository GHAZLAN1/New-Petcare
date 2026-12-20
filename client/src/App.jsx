import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import LostFound from './pages/LostFound';
import MyReports from './pages/MyReports';
import ReportFormPage from './pages/ReportFormPage';
import FindClinics from './pages/FindClinics';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { useSelector } from 'react-redux';
import PetCareGuide from './pages/PetCareGuide';
import AboutUs from './pages/AboutUs';

function DashboardRedirect() {
  const user = useSelector((state) => state.auth.user);
  return <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<DashboardRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/lost-found" element={<LostFound />} />
          <Route path="/find-clinics" element={<FindClinics />} />
          <Route path="/petcare-guide" element={<PetCareGuide />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/dashboard" element={
            <ProtectedRoute role="user"><UserDashboard /></ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
          } />

          <Route path="/my-reports" element={
            <ProtectedRoute role="user"><MyReports /></ProtectedRoute>
          } />
          <Route path="/reports/new" element={
            <ProtectedRoute><ReportFormPage /></ProtectedRoute>
          } />
          <Route path="/reports/:id/edit" element={
            <ProtectedRoute><ReportFormPage /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/lost-found" replace />} />
          
        </Routes>
      </main>
    </>
  );
}
