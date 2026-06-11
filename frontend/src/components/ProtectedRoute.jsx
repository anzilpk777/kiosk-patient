import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute Component
 * Wraps routes that require admin authentication
 * Redirects to login if no valid token exists
 */
const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('adminToken');

    if (!token) {
        return (
            <Navigate
                to="/admin-login"
                replace
                state={{
                    toast: {
                        message: 'Please login first',
                        id: 'admin-auth',
                    },
                }}
            />
        );
    }

    return children;
};

export default ProtectedRoute;
