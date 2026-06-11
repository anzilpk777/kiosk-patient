import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import {
    Mail,
    Lock,
    EyeOff,
    Eye,
    ShieldUser,
    UserRoundCheck,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { adminLogin } from '../services/api';
import '../styles/global.css';

function AdminLoginPage() {
    const navigate = useNavigate();
    const location = useLocation();

    // Separate states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    function handleEmailChange(e) {
        setEmail(e.target.value);
    }

    function handlePasswordChange(e) {
        setPassword(e.target.value);
    }

    function toggleShowPassword() {
        setShowPassword(!showPassword);
    }

    async function handleLogin(e) {
        e.preventDefault();
        try {
            setIsLoading(true);
            const data = await adminLogin(email, password);
            localStorage.setItem('adminToken', data.token);
            localStorage.setItem('adminUser', JSON.stringify(data));
            toast.success('Login Successful');
            navigate('/admin-dashboard');
        } catch (error) {
            const errorMessage = error?.response?.data?.message || 'Login failed';
            if (errorMessage === 'Invalid email or password') {
                toast.error('Invalid email or password');
            } else {
                toast.error(errorMessage);
            }
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(function () {
        const toastData = location.state?.toast;
        if (toastData) {
            toast.error(toastData.message, { id: toastData.id });
            navigate(location.pathname, {
                replace: true,
                state: null,
            });
        }
    }, [location, navigate]);

    return (
        <div className="auth-page">
            <Navbar />

            <main className="auth-main">
                <div className="auth-split">
                    {/* Left Panel */}
                    <div className="auth-left">
                        <ShieldUser className="shield-icon" size={64} color="currentColor" />
                        <h1>Admin Login</h1>
                        <p>Sign in to access the admin dashboard and manage patient registrations</p>
                    </div>

                    {/* Right Login Form Card */}
                    <div className="auth-card">
                        <div className="card-avatar">
                            <UserRoundCheck size={32} color="currentColor" />
                        </div>
                        <h2 className="card-title">Welcome Back!</h2>
                        <p className="card-subtitle">Please enter your credentials to continue</p>

                        <form onSubmit={handleLogin}>
                            <div className="field-group">
                                <label className="field-label">
                                    Email Address <span className="required">*</span>
                                </label>
                                <div className="field-input-wrap">
                                    <Mail className="field-icon" size={16} />
                                    <input
                                        type="email"
                                        placeholder="Enter admin email"
                                        value={email}
                                        onChange={handleEmailChange}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="field-group">
                                <label className="field-label">
                                    Password <span className="required">*</span>
                                </label>
                                <div className="field-input-wrap">
                                    <Lock className="field-icon" size={16} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter password"
                                        value={password}
                                        onChange={handlePasswordChange}
                                        required
                                        disabled={isLoading}
                                    />
                                    <button
                                        type="button"
                                        className="toggle-password"
                                        onClick={toggleShowPassword}
                                        disabled={isLoading}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={16} />
                                        ) : (
                                            <Eye size={16} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="btn-login"
                            >
                                {isLoading ? "Logging in..." : "Login"}
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminLoginPage;
