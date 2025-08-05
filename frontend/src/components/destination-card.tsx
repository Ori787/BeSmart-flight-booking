import React from 'react';
import { LocationOnRounded as LocationIcon } from '@mui/icons-material';

interface DestinationCardProps {
  Description: string;
  Destination: string;
  Image: string;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ Description, Destination, Image }) => {
  return (
    <div className="relative min-h-[280px] w-80 rounded-xl overflow-hidden group">
      {/* Background Image */}
      <img
        src={Image}
        loading="lazy"
        alt={Destination}
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex items-center gap-2 mb-2">
          <LocationIcon className="text-white" />
          <h3 className="text-xl font-semibold">{Destination}</h3>
        </div>
        <p className="text-gray-300 text-sm">{Description}</p>
      </div>
    </div>
  );
};

export default DestinationCard; 