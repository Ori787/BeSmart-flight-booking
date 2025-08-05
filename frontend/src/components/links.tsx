import React from 'react';
import { useSelector } from 'react-redux';
import NavLinkComponent from './nav-link';

// Define link types
interface Link {
  to: string;
  children: string;
}

// Define links data
const loggedInLinks: Link[] = [
  { to: '/profile', children: 'Profile' },
  { to: '/bookings', children: 'My Bookings' },
  { to: '/logout', children: 'Logout' },
];

const loggedOutLinks: Link[] = [
  { to: '/login', children: 'Login' },
  { to: '/register', children: 'Register' },
];

const Links: React.FC = () => {
  const loggedIn = useSelector((state: any) => state.authSlice.loggedIn);

  return (
    <div className="flex-grow hidden md:flex">
      {loggedIn &&
        loggedInLinks.map((link, index) => (
          <NavLinkComponent to={link.to} key={`logged-in-${index}`}>
            {link.children}
          </NavLinkComponent>
        ))}
      
      {!loggedIn &&
        loggedOutLinks.map((link, index) => (
          <NavLinkComponent to={link.to} key={`logged-out-${index}`}>
            {link.children}
          </NavLinkComponent>
        ))}
    </div>
  );
};

export default Links; 