import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import ROUTES from '../Routes/routesModel';

interface AuthGuardProps {
  children: React.ReactNode;
}

interface RootState {
  authSlice: {
    loggedIn: boolean;
  };
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const loggedIn = useSelector((bigPie: RootState) => bigPie.authSlice.loggedIn);
  
  if (!loggedIn) {
    return <Navigate to={ROUTES.LOGIN} replace={true} />;
  }
  
  return <>{children}</>;
};

export default AuthGuard; 