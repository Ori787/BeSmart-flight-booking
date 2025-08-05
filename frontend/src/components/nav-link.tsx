import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavLinkComponentProps {
  to: string;
  children: React.ReactNode;
}

const NavLinkComponent: React.FC<NavLinkComponentProps> = ({ to, children }) => {
  return (
    <NavLink 
      to={to}
      className={({ isActive }) => 
        `mx-5 mt-1 text-white hover:text-gray-200 transition-colors duration-200 ${
          isActive ? 'text-blue-200 font-semibold' : ''
        }`
      }
    >
      {children}
    </NavLink>
  );
};

export default NavLinkComponent; 