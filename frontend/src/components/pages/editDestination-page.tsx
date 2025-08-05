import React, { useState } from 'react';
import axios from 'axios';
import { Avatar, Button, TextField, Grid, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { getToken } from '../../services/tokenStorage';

interface DestinationValue {
  Destination: string;
  Image: string;
  Description: string;
}

const EditDestinationComp: React.FC = () => {
  const [destinationValue, setDestinationValue] = useState<DestinationValue>({
    Destination: '',
    Image: '',
    Description: '',
  });

  const handleEditdestination = async (_id: string) => {
    const URL = process.env['REACT_APP_SERVER_BASE_URL'];

    try {
      await axios.put(
        `${URL}/destinations`,
        destinationValue,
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
    setDestinationValue((original) => ({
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
            <form onSubmit={(e) => { e.preventDefault(); handleEditdestination(''); }} className="w-full space-y-4">
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    autoComplete="destination"
                    name="destination"
                    required
                    fullWidth
                    id="destination"
                    value={destinationValue.Destination}
                    onChange={handleInputChange}
                    label="Destination"
                    autoFocus
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    fullWidth
                    id="Description"
                    value={destinationValue.Description}
                    onChange={handleInputChange}
                    label="Description"
                    name="Description"
                    autoComplete="Description"
                    className="bg-white"
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <TextField
                    required
                    fullWidth
                    id="Image"
                    value={destinationValue.Image}
                    onChange={handleInputChange}
                    label="Image"
                    name="Image"
                    autoComplete="Image"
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

export default EditDestinationComp; 