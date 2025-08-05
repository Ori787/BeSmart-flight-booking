import React from 'react';
import { Box } from '@mui/material';
import { useLocation } from 'react-router-dom';
import CustomPaginationActionsTable from './Destinations Data/destinationsdataTable';
import UsersDataTable from './Users Data/usersDataTable';

const Dashboard: React.FC = () => {
  const location = useLocation();

  const usersDataPanel = location.pathname === '/admin/users';
  const destinationsDataPanel = location.pathname === '/admin/destinations';

  return (
    <Box className="p-6">
      {usersDataPanel && <UsersDataTable />}
      {destinationsDataPanel && <CustomPaginationActionsTable />}
    </Box>
  );
};

export default Dashboard; 