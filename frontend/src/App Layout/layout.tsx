import React from 'react';
import { MyBox } from '../components/Search-Box';
import { Mainlayoutcomp } from './main-layout';

interface LayoutCompProps {
  children: React.ReactNode;
}

const LayoutComp: React.FC<LayoutCompProps> = ({ children }) => {
  return (
    <>
      <MyBox />
      <Mainlayoutcomp>{children}</Mainlayoutcomp>
    </>
  );
};

export default LayoutComp; 