import { useRole } from '../context/RoleContext';
import { useAuth } from '../context/AuthContext';
import AdminDashboard from '../paages/AdminDashboard';
import UserDashboard from '../paages/UserDashboard';
import { Navigate } from 'react-router-dom';

const DashboardNavigator = () => {
    const { currentRole } = useRole();
    const { user } = useAuth();
    
    // Check if user has admin privileges
    const hasAdminAccess = user?.roles?.includes('admin');
    
    // If trying to access admin dashboard without admin privileges, redirect to user dashboard
    if (currentRole === 'admin' && !hasAdminAccess) {
        return <Navigate to="/dashboard" replace />;
    }

    // Render appropriate dashboard based on current role
    switch(currentRole) {
        case 'admin':
            return <AdminDashboard />;
        case 'user':
        default:
            return <UserDashboard />;
    }
}

export default DashboardNavigator;

