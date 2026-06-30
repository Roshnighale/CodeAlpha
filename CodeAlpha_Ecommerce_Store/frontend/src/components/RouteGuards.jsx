import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = () => {
  const { userInfo } = useAuth();
  return userInfo ? <Outlet /> : <Navigate to="/login" replace />;
};

export const AdminRoute = () => {
  const { userInfo } = useAuth();
  return userInfo?.role === 'admin' ? <Outlet /> : <Navigate to="/" replace />;
};
