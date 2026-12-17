import React from 'react'
import LeftContainer from './LeftContainer'
import RightContainer from './RightContainer'

const Center = (props) => {
  return (
    <div className='flex items-center gap-8 px-10 py-10  h-[90vh]'>
      <LeftContainer/>
      <RightContainer users={props.users}/>
    </div>
  )
}

export default Center
