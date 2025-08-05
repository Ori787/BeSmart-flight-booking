import React, { useState } from 'react';
import { Avatar, Menu, MenuItem, ListItemIcon, Divider, IconButton, Tooltip } from '@mui/material';
import { Settings, Logout, AccountCircleRounded as AccountCircle } from '@mui/icons-material';
import MenuPopupState from './menu';
import logout from '../Logic/logout/logout';

const AccountMenu: React.FC = () => {
  const handleLogout = logout();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="flex items-center justify-end text-center mt-[-6] md:mt-[-6] lg:mt-[-6]">
      <MenuPopupState />
      
      <Tooltip title="Account settings">
        <IconButton
          onClick={handleClick}
          size="small"
          className="ml-2 text-white hover:bg-white/10"
          aria-controls={open ? 'account-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
        >
          <AccountCircle />
        </IconButton>
      </Tooltip>
      
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 0,
          className: "overflow-visible filter drop-shadow-lg mt-1.5",
          sx: {
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            '&::before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={handleClose} className="hover:bg-gray-50">
          <Avatar className="w-8 h-8 mr-2" /> Profile
        </MenuItem>
        <MenuItem onClick={handleClose} className="hover:bg-gray-50">
          <Avatar className="w-8 h-8 mr-2" /> My account
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleClose} className="hover:bg-gray-50">
          <ListItemIcon>
            <Settings fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <MenuItem 
          onClick={() => {
            handleClose();
            handleLogout();
          }}
          className="hover:bg-gray-50"
        >
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </div>
  );
};

export default AccountMenu; 