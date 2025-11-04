import React, { useEffect } from 'react'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import Exprience from './Component/Exprience'
import Skill from './Component/Skill'
import Prooject from './Component/Prooject'
import Contact from './Component/Contact'
import Aos from 'aos'
import "aos/dist/aos.css"



const App = () => {

  useEffect(() => {
    Aos.init();


  },[])

  return (
    <>
      <Navbar />
      <div className="container">
        <Home />
        <Exprience />
        <Skill />
        <Prooject />
        <Contact />
      </div>
    </>
  )
}

export default App
