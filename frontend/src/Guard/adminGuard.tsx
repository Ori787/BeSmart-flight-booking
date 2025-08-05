import React from 'react';
import { getToken } from '../services/tokenStorage';
import { jwtDecode } from 'jwt-decode';
import { Navigate } from 'react-router-dom';
import ROUTES from '../Routes/routesModel';

interface AdminGuardProps {
  children: React.ReactNode;
}

interface DecodedToken {
  isAdmin: boolean;
  [key: string]: any;
}

const AdminGuard: React.FC<AdminGuardProps> = ({ children }) => {
  const token = getToken();
  
  if (!token) {
    return <Navigate to={ROUTES.HOME} replace={true} />;
  }
  
  try {
    const decodedToken = jwtDecode<DecodedToken>(token);

    if (!decodedToken.isAdmin) {
      return <Navigate to={ROUTES.HOME} replace={true} />;
    }
    
    return <>{children}</>;
  } catch (error) {
    console.error('Error decoding token:', error);
    return <Navigate to={ROUTES.HOME} replace={true} />;
  }
};

export default AdminGuard; 