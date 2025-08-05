import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

interface Hotel {
  name: string;
  price?: number;
  rating?: number;
  location?: string;
}

const fetchHotels = async (cityCode: string): Promise<Hotel[]> => {
  try {
    // This would be replaced with actual API call
    const response = await axios.get(`/api/hotels?city=${cityCode}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching hotels:', error);
    return [];
  }
};

export const useHotles = () => {
  return useMutation({
    mutationFn: fetchHotels,
    onSuccess: (data) => {
      console.log('Hotels fetched successfully:', data);
    },
    onError: (error) => {
      console.error('Error fetching hotels:', error);
    },
  });
}; 