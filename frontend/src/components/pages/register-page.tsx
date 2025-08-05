import React from 'react';
import { Avatar, Button, TextField, FormControlLabel, Checkbox, Link, Typography, Grid } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import SignupLogic from '../../hooks/signupLogic';
import SignupRequest from '../../Logic/Data Insertion/signUpRequest';

interface CopyrightProps {
  className?: string;
}

function Copyright({ className }: CopyrightProps) {
  return (
    <Typography variant="body2" color="text.secondary" align="center" className={className}>
      {'Copyright © '}
      <Link color="inherit" href="https://mui.com/" className="no-underline">
        BeSmart
      </Link>{' '}
      {new Date().getFullYear()}
      {'.'}
    </Typography>
  );
}

const SignUp: React.FC = () => {
  const { signupValue, handleInputChange } = SignupLogic();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    SignupRequest(signupValue);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="flex flex-col items-center">
            <Avatar className="mb-4 bg-besmart-secondary">
              <LockOutlinedIcon />
            </Avatar>
            <Typography component="h1" variant="h5" className="mb-6">
              Sign up
            </Typography>
            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    autoComplete="given-name"
                    name="first"
                    required
                    fullWidth
                    id="first"
                    value={signupValue.first}
                    onChange={handleInputChange}
                    label="First Name"
                    autoFocus
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    fullWidth
                    id="last"
                    value={signupValue.last}
                    onChange={handleInputChange}
                    label="Last Name"
                    name="last"
                    autoComplete="family-name"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    id="PhoneNumber"
                    value={signupValue.PhoneNumber}
                    onChange={handleInputChange}
                    label="Phone Number"
                    name="PhoneNumber"
                    autoComplete="Phone-Number"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    id="email"
                    value={signupValue.email}
                    onChange={handleInputChange}
                    label="Email Address"
                    name="email"
                    autoComplete="email"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type="password"
                    id="password"
                    value={signupValue.password}
                    onChange={handleInputChange}
                    autoComplete="new-password"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    name="street"
                    label="Street"
                    type="text"
                    id="street"
                    value={signupValue.street}
                    onChange={handleInputChange}
                    autoComplete="Address"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={3} sm={3}>
                  <TextField
                    required
                    fullWidth
                    id="country"
                    value={signupValue.country}
                    onChange={handleInputChange}
                    label="Country"
                    name="country"
                    autoComplete="country"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={3} sm={3}>
                  <TextField
                    required
                    fullWidth
                    id="zip"
                    value={signupValue.zip}
                    onChange={handleInputChange}
                    label="ZIP"
                    name="zip"
                    autoComplete="zip"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={3} sm={3}>
                  <TextField
                    required
                    fullWidth
                    id="city"
                    value={signupValue.city}
                    onChange={handleInputChange}
                    label="City"
                    name="city"
                    autoComplete="city"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={3}>
                  <TextField
                    required
                    fullWidth
                    id="houseNumber"
                    value={signupValue.houseNumber}
                    onChange={handleInputChange}
                    label="House Number"
                    name="houseNumber"
                    autoComplete="houseNumber"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        value={signupValue.isBusiness}
                        id="isBusiness"
                        onChange={handleInputChange}
                        color="primary"
                        checked={signupValue.isBusiness}
                      />
                    }
                    label="Is this a business user?"
                  />
                </Grid>
              </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="mt-6 mb-4 h-12 bg-besmart-primary hover:bg-besmart-primary-dark"
              >
                Sign Up
              </Button>
              <div className="text-right">
                <Link href="/login" variant="body2" className="text-besmart-primary hover:text-besmart-primary-dark">
                  Already have an account? Sign in
                </Link>
              </div>
            </form>
          </div>
        </div>
        <Copyright className="mt-8" />
      </div>
    </div>
  );
};

export { SignUp }; 