import React from 'react';

interface FlightOfferCardProps {
  price: number;
  origin: string;
  destination: string;
  isDirectFlightOutbound: boolean;
  isDirectFlightInbound: boolean;
  connectionFinalDestination: string;
}

const FlightOfferCard: React.FC<FlightOfferCardProps> = ({ 
  price, 
  origin, 
  destination, 
  isDirectFlightOutbound, 
  isDirectFlightInbound, 
  connectionFinalDestination 
}) => {
  return (
    <div className="flex justify-center p-2">
      <div className="flex justify-center gap-2 flex-wrap p-0 m-0 max-w-[600px] w-full">
        <div className="card min-w-[300px] w-full h-[33vh] mt-[3.5vh] border-2 border-besmart-primary rounded-lg">
          <div className="p-4">
            <p className="text-sm text-gray-600 mb-4">
              {isDirectFlightOutbound ? 'Direct Flight' : 'Flight with Connection Stops'}
            </p>
            
            <div className="flex justify-between mb-4">
              <span className="font-bold">{origin}</span>
              <span className="font-bold">
                {isDirectFlightInbound ? destination : connectionFinalDestination}
              </span>
            </div>
            
            <div className="h-12"></div>
            
            <div className="flex justify-between mb-4">
              <span className="font-bold">
                {isDirectFlightInbound ? destination : connectionFinalDestination}
              </span>
              <span className="font-bold">{origin}</span>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              {isDirectFlightInbound ? 'Direct Flight' : 'Flight with Connection Stops'}
            </p>
            
            <div className="flex justify-end">
              <span className="font-bold">Total Price: {price} EUR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightOfferCard; 