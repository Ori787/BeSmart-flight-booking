import React, { useState } from 'react';
import { Avatar, Button, TextField, Grid, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import SignupRequest from '../../Logic/Data Insertion/signUpRequest';
import destinationInsertion from '../../Logic/Data Insertion/destinationInsertion';

interface UserInputValue {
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
  isBusiness: boolean;
}

interface DestinationInputValue {
  Description: string;
  Image: string;
  Destination: string;
}

interface RootState {
  addUserClicked: {
    clicked: boolean;
  };
  addDestinationClick: {
    clicked: boolean;
  };
}

const DataInsertionForm: React.FC = () => {
  const addUserClicked = useSelector((bigPie: RootState) => bigPie.addUserClicked.clicked);
  // const addDestinationClicked = useSelector((bigPie: RootState) => bigPie.addDestinationClick.clicked);

  const [UserinputValue, setUserInputValue] = useState<UserInputValue>({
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
    isBusiness: false,
  });

  const [DestinationinputValue, setDestinationInputValue] = useState<DestinationInputValue>({
    Description: '',
    Image: '',
    Destination: '',
  });

  const handleUserInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInputValue((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleDestinationInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDestinationInputValue((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (addUserClicked) {
      SignupRequest(UserinputValue);
    } else {
      destinationInsertion(DestinationinputValue);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="flex flex-col items-center">
            <Avatar className="mb-4 bg-besmart-secondary"></Avatar>
            <Typography component="h1" variant="h5" className="mb-6">
              Add new {addUserClicked ? 'user' : 'destination'}
            </Typography>
            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    fullWidth
                    name={addUserClicked ? 'first' : 'Destination'}
                    id={addUserClicked ? 'first' : 'Destination'}
                    value={addUserClicked ? UserinputValue.first : DestinationinputValue.Destination}
                    onChange={addUserClicked ? handleUserInputChange : handleDestinationInputChange}
                    label={addUserClicked ? 'First Name' : 'Destination'}
                    autoFocus
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    name={addUserClicked ? 'middle' : 'Description'}
                    id={addUserClicked ? 'middle' : 'Description'}
                    value={addUserClicked ? UserinputValue.middle : DestinationinputValue.Description}
                    onChange={addUserClicked ? handleUserInputChange : handleDestinationInputChange}
                    label={addUserClicked ? 'Middle Name' : 'Description'}
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <TextField
                    required
                    fullWidth
                    name={addUserClicked ? 'last' : 'Image'}
                    id={addUserClicked ? 'last' : 'Image'}
                    value={addUserClicked ? UserinputValue.last : DestinationinputValue.Image}
                    onChange={addUserClicked ? handleUserInputChange : handleDestinationInputChange}
                    label={addUserClicked ? 'Last Name' : 'Image'}
                    className="bg-white"
                  />
                </Grid>
                {addUserClicked && (
                  <>
                    <Grid item xs={12} sm={12}>
                      <TextField
                        required
                        fullWidth
                        name="email"
                        id="email"
                        value={UserinputValue.email}
                        onChange={handleUserInputChange}
                        label="Email"
                        type="email"
                        className="bg-white"
                      />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <TextField
                        required
                        fullWidth
                        name="password"
                        id="password"
                        value={UserinputValue.password}
                        onChange={handleUserInputChange}
                        label="Password"
                        type="password"
                        className="bg-white"
                      />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <TextField
                        required
                        fullWidth
                        name="phoneNumber"
                        id="PhoneNumber"
                        value={UserinputValue.PhoneNumber}
                        onChange={handleUserInputChange}
                        label="Phone Number"
                        className="bg-white"
                      />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <TextField
                        required
                        fullWidth
                        name="Country"
                        id="country"
                        value={UserinputValue.country}
                        onChange={handleUserInputChange}
                        label="Country"
                        className="bg-white"
                      />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <TextField
                        required
                        fullWidth
                        name="City"
                        id="city"
                        value={UserinputValue.city}
                        onChange={handleUserInputChange}
                        label="City"
                        className="bg-white"
                      />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <TextField
                        required
                        fullWidth
                        name="Street"
                        id="street"
                        value={UserinputValue.street}
                        onChange={handleUserInputChange}
                        label="Street"
                        className="bg-white"
                      />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <TextField
                        required
                        fullWidth
                        name="House Number"
                        id="houseNumber"
                        value={UserinputValue.houseNumber}
                        onChange={handleUserInputChange}
                        label="House Number"
                        className="bg-white"
                      />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                      <TextField
                        required
                        fullWidth
                        name="Zip"
                        id="zip"
                        value={UserinputValue.zip}
                        onChange={handleUserInputChange}
                        label="ZIP"
                        className="bg-white"
                      />
                    </Grid>
                  </>
                )}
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

export default DataInsertionForm; 