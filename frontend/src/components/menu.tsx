import React from 'react';
import { Menu, MenuItem, IconButton } from '@mui/material';
import PopupState, { bindTrigger, bindMenu } from 'material-ui-popup-state';
import { Menu as MenuIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const MenuPopupState: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PopupState variant="popover" popupId="demo-popup-menu">
      {(popupState) => (
        <React.Fragment>
          <IconButton {...bindTrigger(popupState)} className="text-white hover:bg-white/10">
            <MenuIcon />
          </IconButton>
          <Menu {...bindMenu(popupState)} className="mt-1">
            <MenuItem 
              onClick={() => {
                popupState.close();
                navigate('/');
              }}
              className="hover:bg-gray-50"
            >
              Flights
            </MenuItem>
            <MenuItem 
              onClick={() => {
                popupState.close();
                navigate('/hotels');
              }}
              className="hover:bg-gray-50"
            >
              Hotels
            </MenuItem>
          </Menu>
        </React.Fragment>
      )}
    </PopupState>
  );
};

export default MenuPopupState; 