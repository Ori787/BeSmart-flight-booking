import React, { useState } from 'react';
import axios, { isAxiosError } from 'axios';
import { TextField, Button, Grid, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';
import MediaCover from '../components/flight-offer-card';
import HotelOffers from './hotel-offers';
import DestinationList from '../components/destination-list';
import axiosRetry from 'axios-retry';
import { isEmptyArray } from '../utils/common';

interface FlightOffer {
  price: {
    total: number;
  };
  itineraries: Array<{
    segments: Array<{
      departure: {
        iataCode: string;
      };
      arrival: {
        iataCode: string;
      };
    }>;
  }>;
}

const amadeusInstance = axios.create({
  baseURL: 'https://test.api.amadeus.com/v2',
});

const data = new URLSearchParams({
  grant_type: 'client_credentials',
  client_id: 'Vnrfvp4jVQ1SWRMznbtvRMwsxlACv8j3',
  client_secret: 'Dx7MCQljkRavFAf8',
});

let accessToken = '';

amadeusInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (isAxiosError(error)) {
      if (error.response?.status === 401) {
        const tokenResponse = await axios.post(
          'https://test.api.amadeus.com/v1/security/oauth2/token',
          data,
          {
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          }
        );

        accessToken = tokenResponse.data.access_token;
      }
    }

    return Promise.reject(error);
  }
);

axiosRetry(amadeusInstance, {
  retries: 3,
  retryCondition: () => true,
});

const FlightOffers: React.FC = () => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [adults, setAdults] = useState('');
  const [flightOffers, setFlightOffers] = useState<FlightOffer[]>([]);

  const location = useLocation();
  const ishome = location.pathname === '/';
  const isHotels = location.pathname === '/hotels';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await amadeusInstance.get('/shopping/flight-offers', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
          originLocationCode: origin,
          destinationLocationCode: destination,
          departureDate: departureDate,
          returnDate: returnDate,
          adults: adults,
        },
      });

      const data = response.data.data;
      setFlightOffers(data);
    } catch (error) {
      console.error('Error fetching flight offers:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Search */}
      <div className="bg-besmart-primary text-white py-16">
        <div className="container mx-auto px-4">
          <Typography variant="h2" className="text-center mb-8 font-bold">
            Find Your Perfect Flight
          </Typography>
          <Typography variant="h6" className="text-center mb-12 text-blue-100">
            AI-Powered Flight Booking with Real-time Pricing
          </Typography>
          
          {/* Search Form */}
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    className="bg-white w-full"
                    autoComplete="Origin"
                    name="Origin"
                    fullWidth
                    id="Origin"
                    label="From"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    autoFocus
                    InputLabelProps={{
                      className: 'mt-[-1.8]',
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    className="bg-white w-full"
                    autoComplete="Destination"
                    name="Destination"
                    fullWidth
                    id="Destination"
                    label="To"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    autoFocus
                    InputLabelProps={{
                      className: 'mt-[-1.8]',
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    className="bg-white w-full"
                    autoComplete="Depart"
                    name="Depart"
                    fullWidth
                    id="Depart"
                    label="Depart"
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    autoFocus
                    InputLabelProps={{
                      className: 'mt-[-1.8]',
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    className="bg-white w-full"
                    autoComplete="Return"
                    name="Return"
                    fullWidth
                    id="Return"
                    label="Return"
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    autoFocus
                    InputLabelProps={{
                      className: 'mt-[-1.8]',
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    className="bg-white w-full"
                    autoComplete="Travelers"
                    name="Travelers"
                    fullWidth
                    id="Travelers"
                    label="Travelers"
                    type="number"
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                    autoFocus
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={2}>
                  <Button
                    variant="contained"
                    className="h-14 w-full bg-besmart-secondary hover:bg-besmart-secondary-dark"
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading ? 'Searching...' : 'Search'}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-8">
        {isHotels && <HotelOffers />}

        {ishome && (
          <div>
            {isEmptyArray(flightOffers) && (
              <div className="text-center mb-12">
                <Typography variant="h4" className="mb-8 font-light text-gray-800">
                  Popular Destinations
                </Typography>
                <Typography variant="body1" className="text-gray-600 mb-8">
                  Discover amazing destinations and start planning your next adventure
                </Typography>
                <DestinationList />
              </div>
            )}
            
            {!isEmptyArray(flightOffers) && (
              <div>
                <Typography variant="h4" className="mb-6 font-light text-gray-800">
                  Flight Results
                </Typography>
                <Grid container spacing={3}>
                  {flightOffers.map((offer, index) => (
                    <Grid item xs={12} md={6} lg={4} key={index}>
                      <MediaCover
                        price={offer.price.total}
                        origin={offer.itineraries[0]?.segments[0]?.departure?.iataCode || ''}
                        destination={offer.itineraries[0]?.segments[0]?.arrival?.iataCode || ''}
                        isDirectFlightOutbound={offer.itineraries[0]?.segments?.length === 1}
                        isDirectFlightInbound={
                          offer.itineraries.length > 1 &&
                          offer.itineraries[1]?.segments?.length === 1
                        }
                        connectionFinalDestination={
                          offer.itineraries[0] &&
                          Array.isArray(offer.itineraries[0].segments) &&
                          offer.itineraries[0].segments.length > 1 &&
                          offer.itineraries[0].segments[1] &&
                          offer.itineraries[0].segments[1].arrival &&
                          offer.itineraries[0].segments[1].arrival.iataCode
                            ? offer.itineraries[0].segments[1].arrival.iataCode
                            : ''
                        }
                      />
                    </Grid>
                  ))}
                </Grid>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export { FlightOffers }; 