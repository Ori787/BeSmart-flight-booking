import React, { useState } from 'react';
import { TextField, Button, CircularProgress } from '@mui/material';
import { HotelOffer } from '../components/hotel-list-card';
import { useHotles } from '../hooks/requests/use-hotels';

interface Hotel {
  name: string;
}

const HotelList: React.FC = () => {
  const [cityCode, setCityCode] = useState('');

  const { data: hotels = [], mutateAsync: getHotels, isPending: isGettingHotels } = useHotles();

  const handleFetchHotels = async () => {
    await getHotels(cityCode);
  };

  const handleCityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCityCode(event.target.value);
  };

  return (
    <>
      <div className="flex-grow mt-5 ml-6">
        <div className="grid grid-cols-1 sm:grid-cols-6 gap-2 justify-center">
          <div className="col-span-1 sm:col-span-6">
            <TextField
              className="bg-white"
              autoComplete="city"
              name="city"
              fullWidth
              id="city"
              label="City"
              type="text"
              value={cityCode}
              onChange={handleCityChange}
              autoFocus
            />
          </div>
          <Button 
            variant="contained" 
            className="h-[7vh] mt-2 ml-10" 
            onClick={handleFetchHotels}
          >
            Search
          </Button>
          <div className="col-span-2.4"></div>
        </div>
      </div>
      
      <div className="mt-10">
        <div className="mt-[120px] z-[9999]">
          {isGettingHotels && (
            <CircularProgress />
          )}
        </div>

        {hotels.map((offer: Hotel, index: number) => (
          <HotelOffer
            key={index}
            name={offer.name}
          />
        ))}
      </div>
    </>
  );
};

export default HotelList; 