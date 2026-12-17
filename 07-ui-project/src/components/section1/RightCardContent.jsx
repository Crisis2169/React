import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
      <h2 className="bg-white text-2xl font-semibold rounded-full h-14 w-14 flex justify-center items-center">
        {props.id + 1}
      </h2>
      <div>
        <p className="text-shadow-2xs text-xl leading-6 mb-10 text-white">
          {props.intro}
        </p>
        <div className="flex justify-between">
          <button
            style={{ backgroundColor: props.color }}
            className="bg-blue-600 text-white font-medium rounded-full px-8 py-3"
          >
            {props.tag}
          </button>
          <button className="bg-white text-black font-medium rounded-full px-8 py-3">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default RightCardContent
