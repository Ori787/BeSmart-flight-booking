import React, { useState } from 'react';
import axios from 'axios';
import { Avatar, Button, TextField, Grid, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { getToken } from '../../services/tokenStorage';

interface UserValue {
  first: string;
  middle: string;
  last: string;
  PhoneNumber: string;
  email: string;
  password: string;
  country: string;
  zip: string;
  city: string;
  street: string;
  houseNumber: string;
  isBusiness: string;
}

const EditUserComp: React.FC = () => {
  const [userValue, setUserValue] = useState<UserValue>({
    first: '',
    middle: '',
    last: '',
    PhoneNumber: '',
    email: '',
    password: '',
    country: '',
    zip: '',
    city: '',
    street: '',
    houseNumber: '',
    isBusiness: '',
  });

  const handleEditUser = async (_id: string) => {
    const URL = process.env['REACT_APP_SERVER_BASE_URL'];

    try {
      await axios.put(
        `${URL}/users`,
        userValue,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
          params: {
            _id,
          },
        }
      );
    } catch (err) {
      console.log('Error', err);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserValue((original) => ({
      ...original,
      [e.target.id]: e.target.value,
    }));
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
              Update your information
            </Typography>
            <form onSubmit={(e) => { e.preventDefault(); handleEditUser(''); }} className="w-full space-y-4">
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    autoComplete="given-name"
                    name="first"
                    required
                    fullWidth
                    id="first"
                    value={userValue.first}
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
                    value={userValue.last}
                    onChange={handleInputChange}
                    label="Last Name"
                    name="last"
                    autoComplete="family-name"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <TextField
                    required
                    fullWidth
                    id="PhoneNumber"
                    value={userValue.PhoneNumber}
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
                    value={userValue.email}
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
                    value={userValue.password}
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
                    value={userValue.street}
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
                    value={userValue.country}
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
                    value={userValue.zip}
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
                    value={userValue.city}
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
                    value={userValue.houseNumber}
                    onChange={handleInputChange}
                    label="House Number"
                    name="houseNumber"
                    autoComplete="houseNumber"
                    className="bg-white"
                  />
                </Grid>
              </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="mt-6 mb-4 h-12 bg-besmart-primary hover:bg-besmart-primary-dark"
              >
                Update
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUserComp; 