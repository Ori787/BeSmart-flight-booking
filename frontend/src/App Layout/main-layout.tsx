import React from 'react';

interface MainlayoutcompProps {
  children: React.ReactNode;
}

const Mainlayoutcomp: React.FC<MainlayoutcompProps> = ({ children }) => {
  return (
    <div className="min-h-[85vh]">
      {children}
    </div>
  );
};

export { Mainlayoutcomp }; 