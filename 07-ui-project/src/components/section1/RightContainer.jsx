import React from 'react'
import RightCard from './RightCard';

const RightContainer = (props) => {
  return <div id='right' className="h-full p-6 w-3/4 flex gap-4 flex-nowrap overflow-x-auto rounded-4xl ">
    {props.users.map(function(elem,index) {
        return <RightCard color={elem.color} key={index} id={index} img={elem.img} tag={elem.tag} intro={elem.intro}/>;
        })}   
  </div>;
}

export default RightContainer
