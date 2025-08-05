import React from 'react';
import { Avatar, Button, TextField, FormControlLabel, Checkbox, Link, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import LoginLogic from '../../Logic/Login/login';

interface CopyrightProps {
  className?: string;
}

function Copyright({ className }: CopyrightProps) {
  return (
    <Typography variant="body2" color="text.secondary" align="center" className={className}>
      {'Copyright © '}
      <Link color="inherit" href="https://mui.com/">
        Your Website
      </Link>{' '}
      {new Date().getFullYear()}
      {'.'}
    </Typography>
  );
}

const SignInSide: React.FC = () => {
  const { loginValue, HandleInputChange, HandleLoginClick, handleRememberMe, rememberMe } = LoginLogic();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 h-screen">
      <div
        className="hidden sm:block sm:col-span-4 md:col-span-7 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://source.unsplash.com/random?wallpapers)',
        }}
      />
      <div className="col-span-1 sm:col-span-8 md:col-span-5 bg-white shadow-lg">
        <div className="flex flex-col items-center justify-center min-h-screen p-8">
          <Avatar className="mb-4 bg-besmart-secondary">
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5" className="mb-8">
            Sign in
          </Typography>
          <form onSubmit={HandleLoginClick} className="w-full max-w-md space-y-4">
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              onChange={HandleInputChange}
              value={loginValue.email}
              className="bg-white"
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              onChange={HandleInputChange}
              value={loginValue.password}
              className="bg-white"
            />
            <FormControlLabel
              control={
                <Checkbox
                  value="checkbox"
                  id="rememberMe"
                  onChange={handleRememberMe}
                  color="primary"
                  checked={rememberMe}
                />
              }
              label="Remember me"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              className="mt-6 mb-4 h-12 bg-besmart-primary hover:bg-besmart-primary-dark"
            >
              Sign In
            </Button>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <Link href="#" variant="body2" className="text-besmart-primary hover:text-besmart-primary-dark">
                  Forgot password?
                </Link>
              </div>
              <div className="text-right">
                <Link href="/signup" variant="body2" className="text-besmart-primary hover:text-besmart-primary-dark">
                  {"Don't have an account? Sign Up"}
                </Link>
              </div>
            </div>
            <Copyright className="mt-8" />
          </form>
        </div>
      </div>
    </div>
  );
};

export { SignInSide }; 