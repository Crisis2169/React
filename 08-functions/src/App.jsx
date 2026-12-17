import React from 'react'

const App = () => {
  function btnClicked(){
    console.log("button is clicked");
  }
  function mouseEnter(){
    console.log("mouse entered")
  }
  function inputChanging(val){
    console.log(val);
  }
  
      const pageScrolling =(elem)=> {
        if(elem>0){
          console.log("seedha scrolling");
        }
        else {
          console.log("ulta scrolling");
      }
    }
  return (
    <div>
      {/* <h1>Hello</h1>
      <button onMouseEnter={()=>{
        console.log('btn click')
      }} onClick={btnClicked}>change user</button> */}

      <div onWheel={(elem)=>{
        pageScrolling(elem.deltaY);
      }}>
        <div className='page1'>page1</div>
        <div className='page2'>page1</div>
        <div className='page3'>page1</div>
      </div>

      {/* <input onChange={(elem)=>{
        inputChanging(elem.target.value);
      }} type="text" placeholder='enter text'/>
       */}
    </div>
  )
}

export default App
