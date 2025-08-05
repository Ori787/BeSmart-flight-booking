import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DestinationCard from './destination-card';

interface Destination {
  Image: string;
  Destination: string;
  Description: string;
}



const DestinationList: React.FC = () => {
  const [destinationList, setDestinationList] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/destinations', {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        setDestinationList(response.data.data);
      } catch (err: any) {
        console.error('Failed to fetch destinations:', err);
        setError('Failed to load destinations');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-besmart-secondary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-8 text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mt-8">
      {destinationList.map((destination, index) => (
        <div key={index} className="flex justify-center">
          <DestinationCard
            Image={destination.Image}
            Destination={destination.Destination}
            Description={destination.Description}
          />
        </div>
      ))}
    </div>
  );
};

export default DestinationList; 