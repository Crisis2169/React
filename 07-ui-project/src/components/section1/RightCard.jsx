import React from 'react'
import RightCardContent from './RightCardContent';

const RightCard = (props) => {
  return (
    <div className="overflow-hidden relative rounded-4xl h-full w-80 shrink-0">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt=""
      />
      <RightCardContent id={props.id} tag={props.tag} intro={props.intro} color={props.color}/>
    </div>
  );
}

export default RightCard
