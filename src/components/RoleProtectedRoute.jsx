import React from 'react';
import { useNavigate } from 'react-router-dom';
import useCurrentUserProfile from '../hooks/useCurrentUserProfile';
import ProtectedRoute from './ProtectedRoute';
import './ProtectedRoute.css';

/**
 * Role-based protected route that checks both authentication and role
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components to render
 * @param {string} props.requiredRole - Required role ('teacher' or 'superadmin')
 * @param {string} props.redirectTo - Route to redirect to if role doesn't match (default: '/teacher')
 */
const RoleProtectedRoute = ({ children, requiredRole, redirectTo = '/teacher' }) => {
  const { user, profile, loading, isSuperAdmin, isTeacher, error } = useCurrentUserProfile();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!loading) {
      // If there's no user at all, redirect (not authenticated)
      if (!user) {
        navigate('/login');
        return;
      }

      // If there's a user but no profile (and not a timeout error), allow some time before redirecting
      if (!profile && !error) {
        return; // Wait for profile to load
      }

      // If profile exists, check role
      if (profile) {
      const hasRequiredRole = 
        (requiredRole === 'superadmin' && isSuperAdmin) ||
        (requiredRole === 'teacher' && isTeacher);

      if (!hasRequiredRole) {
        navigate(redirectTo);
      }
    }
      // If there's a persistent error and no profile after loading, redirect
      else if (error && !error.includes('timeout')) {
        navigate(redirectTo);
      }
    }
  }, [loading, user, profile, error, requiredRole, isSuperAdmin, isTeacher, navigate, redirectTo]);

  // Show loading while checking profile
  if (loading) {
    return (
      <div className="protected-route-loading">
        <div className="loading-spinner"></div>
        <p className="loading-text">Đang kiểm tra quyền truy cập...</p>
      </div>
    );
  }

  // Check role
  if (profile) {
    const hasRequiredRole = 
      (requiredRole === 'superadmin' && isSuperAdmin) ||
      (requiredRole === 'teacher' && isTeacher);

    if (!hasRequiredRole) {
      return null; // Will redirect
    }
  }

  return <ProtectedRoute>{children}</ProtectedRoute>;
};

export default RoleProtectedRoute;
