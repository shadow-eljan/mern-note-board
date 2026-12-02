import { Navigate } from 'react-router';
import useAuth from '../context/useAuth.js';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Checking your session...</div>;
    }

    return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
