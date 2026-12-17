import React from 'react'
import "remixicon/fonts/remixicon.css";
import Herotext from './Herotext';
import Arro from './Arro';

const LeftContainer = () => {
  return (
    <div className=" flex flex-col justify-between h-full w-1/3  ">
      <Herotext/>
      <Arro/>
      
    </div>
  );
}

export default LeftContainer
