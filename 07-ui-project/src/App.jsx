import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {
  const users = [
    {
      img: "https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Frontend developer based in Mumbai.",
      tag: "Developer",
      color: 'royalblue'
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1658506656752-4f1b1c1d5916?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "UI/UX designer focused on accessibility.",
      tag: "Designer",
      color:'green'
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1731355866971-42046925bb95?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: "Product manager building web tools.",
      tag: "Product",
      color:'pink'
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661594430156-6d5973b67131?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: " manages ui web tools.",
      tag: "Painter",
      color: 'red'
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661589915345-51d6f69f4b1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
      tag: "Manager",
      color:'orange'
    },
  ];

  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}

export default App
