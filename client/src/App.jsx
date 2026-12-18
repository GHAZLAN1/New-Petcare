
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import LostFound from './pages/LostFound';
import MyReports from './pages/MyReports';
import ReportFormPage from './pages/ReportFormPage';
import FindClinics from './pages/FindClinics';
import PetCareGuide from './pages/PetCareGuide';
import { useSelector } from "react-redux";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";


function DashboardRedirect() {
  const user = useSelector((s) => s.auth.user);
  if (!user) {
    return <Navigate to="/lost-found" replace />;
  }
  if (user.role === "admin") {
    return <AdminDashboard />;
  }
  return <UserDashboard />;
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
          <Route path="/pet-care-guide" element={<PetCareGuide />} />
          <Route
            path="/my-reports"
            element={
              <ProtectedRoute>
                <MyReports />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports/new"
            element={
              <ProtectedRoute>
                <ReportFormPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports/:id/edit"
            element={
              <ProtectedRoute>
                <ReportFormPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/lost-found" replace />} />
        </Routes>
      </main>
    </>
  );
}
