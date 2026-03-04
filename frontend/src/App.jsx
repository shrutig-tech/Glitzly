import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SearchResults from './pages/SearchResults';
import SalonDetail from './pages/SalonDetail';
import BookingPage from './pages/BookingPage';
import MyBookings from './pages/MyBookings';

// Dashboard Pages
import Dashboard from './pages/dashboard/Dashboard';
import RegisterSalon from './pages/dashboard/RegisterSalon';
import ManageServices from './pages/dashboard/ManageServices';
import ManageBookings from './pages/dashboard/ManageBookings';
import SalonSettings from './pages/dashboard/SalonSettings';

// Admin
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Routes>
        {/* Auth routes - no navbar */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard routes - has its own layout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute ownerOnly>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route path="services" element={<ManageServices />} />
          <Route path="bookings" element={<ManageBookings />} />
          <Route path="settings" element={<SalonSettings />} />
        </Route>
        <Route
          path="/dashboard/register-salon"
          element={
            <ProtectedRoute ownerOnly>
              <Navbar />
              <RegisterSalon />
              <Footer />
            </ProtectedRoute>
          }
        />

        {/* Public & Customer routes */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <main className="flex-1">
                <Home />
              </main>
              <Footer />
            </>
          }
        />
        <Route
          path="/search"
          element={
            <>
              <Navbar />
              <main className="flex-1">
                <SearchResults />
              </main>
              <Footer />
            </>
          }
        />
        <Route
          path="/salon/:id"
          element={
            <>
              <Navbar />
              <main className="flex-1">
                <SalonDetail />
              </main>
              <Footer />
            </>
          }
        />
        <Route
          path="/book/:salonId/:serviceId"
          element={
            <ProtectedRoute>
              <Navbar />
              <main className="flex-1">
                <BookingPage />
              </main>
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <Navbar />
              <main className="flex-1">
                <MyBookings />
              </main>
              <Footer />
            </ProtectedRoute>
          }
        />

        {/* Admin Panel */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <>
              <Navbar />
              <main className="flex-1 flex items-center justify-center py-20 pt-32">
                <div className="text-center">
                  <h1 className="text-6xl font-bold text-brand-600 mb-4">404</h1>
                  <p className="text-xl text-gray-600 mb-6">Page not found</p>
                  <a href="/" className="btn-primary">Go Home</a>
                </div>
              </main>
              <Footer />
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
