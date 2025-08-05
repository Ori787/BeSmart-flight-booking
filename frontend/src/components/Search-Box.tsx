import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { Typography } from '@mui/material';
import { Container } from '@mui/material';
import { Box } from '@mui/material';
import ColumnsGrid from './search-inputs';
import AccountMenu from './account-header';
import Links from './links';

const SearchBox: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminPanel = location.pathname.startsWith("/admin");

  const navigateToHotels = () => {
    navigate('/hotels');
  };

  const navigateToFlights = () => {
    navigate('/');
  };

  const navigateToUsersPanel = () => {
    navigate('/admin/users');
  };

  const navigateToDestinationsPanel = () => {
    navigate('/admin/destinations');
  };

  return (
    <div className="w-full">
      <div className="search-container">
        <Links />
        <AccountMenu />
        
        <Box className="mt-7">
          <Typography 
            variant="h4" 
            className="text-white mr-120 mt-2 md:mt-2 sm:-mt-14 xs:-mt-14"
          >
            BeSmart. Travel Smart.
          </Typography>
          
          <Container className="ml-[-48.5] mt-5">
            <Box className={isAdminPanel ? 'hidden' : 'block'}>
              <Button 
                variant="outlined" 
                onClick={navigateToFlights} 
                className="mx-1 text-white border-white hover:bg-white hover:text-besmart-primary"
              >
                Flights
              </Button>
              <Button 
                variant="outlined" 
                onClick={navigateToHotels} 
                className="mx-1 text-white border-white hover:bg-white hover:text-besmart-primary"
              >
                Hotels
              </Button>
            </Box>
            
            {isAdminPanel && (
              <>
                <Button 
                  variant="outlined" 
                  onClick={navigateToUsersPanel} 
                  className="mx-1 text-white border-white hover:bg-white hover:text-besmart-primary"
                >
                  Users Panel
                </Button>
                <Button 
                  variant="outlined" 
                  onClick={navigateToDestinationsPanel} 
                  className="mx-1 text-white border-white hover:bg-white hover:text-besmart-primary"
                >
                  Destinations Panel
                </Button>
              </>
            )}
          </Container>
        </Box>
        
        <Box className="mt-5 md:mt-5 lg:mt-5">
          <ColumnsGrid />
        </Box>
      </div>
    </div>
  );
};

export { SearchBox as MyBox }; 