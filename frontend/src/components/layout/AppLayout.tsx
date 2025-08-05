import React from 'react';
import { Box, AppBar, Toolbar, Typography } from '@mui/material';
import NavLinkComponent from '../nav-link';
import AccountMenu from '../account-header';
import ROUTES from '../../Routes/routesModel';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <Box className="min-h-screen bg-gray-50">
      {/* Header */}
      <AppBar position="static" className="bg-besmart-primary">
        <Toolbar className="justify-between">
          <div className="flex items-center">
            <Typography variant="h6" className="text-white font-bold mr-8">
              BeSmart
            </Typography>
            <nav className="hidden md:flex">
              <NavLinkComponent to={ROUTES.HOME}>Flights</NavLinkComponent>
              <NavLinkComponent to={ROUTES.HOTELS}>Hotels</NavLinkComponent>
            </nav>
          </div>
          <AccountMenu />
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box className="min-h-[calc(100vh-64px)]">
        {children}
      </Box>
    </Box>
  );
}; 