import React from 'react';

interface HotelOfferProps {
  name?: string;
}

export const HotelOffer: React.FC<HotelOfferProps> = ({ name = 'Hotel Offers' }) => {
  return (
    <div className="flex justify-center p-2">
      <div className="flex justify-center gap-2 flex-wrap p-0 m-0 max-w-[600px] w-full">
        <div className="card min-w-[300px] w-full h-[8vh] mt-[3.5vh] border-2 border-besmart-primary rounded-lg">
          <div className="p-4">
            <span className="text-lg font-medium">{name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}; 