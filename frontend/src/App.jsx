import AdminDashboard from './pages/AdminDashboard';
import RegistrationPage from './pages/RegistrationPage';
import ConfirmationPage from './pages/ConfirmationPage';
import WelcomePage from './pages/WelcomePage';
import AdminLoginPage from './pages/AdminLoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import './styles/global.css';

function App() {
    return (
        <>
            <Toaster richColors position="top-center" />
            <Routes>
                <Route path="/" element={<WelcomePage />} />
                <Route path="/register" element={<RegistrationPage />} />
                <Route path="/confirmation/:id" element={<ConfirmationPage />} />
                <Route
                    path="/admin-dashboard"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route path="/admin-login" element={<AdminLoginPage />} />
            </Routes>
        </>
    );
}

export default App;
