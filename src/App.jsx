import { useState } from 'react'
import './App.css'
import NavBar from './components/nav-bar'
import Hero from './components/hero'
import Program from './components/Programs/Program'
import Title from './components/title/title'
import About from './components/about/About'
import Campus from './components/campus/Campus'
import Testimonials from './components/testimonials/Testimonials'
import Contact from './components/contact/contact'
import Footer from './components/footer/Footer'
import VideoPlayer from './components/video-player/VideoPlayer'

function App() {
  const [playState , setPlayState] = useState(false);

  return (
    <>
      <NavBar/>
      <Hero/>
      <div className="container">
        <Title subtitle ="Our Program" title ="What We Offer"/>
      <Program/>
      <About setPlayState={setPlayState}/>
        <Title subtitle ="Gallery" title ="Campus Photos"/>
        <Campus/>
        <Title subtitle ="Testimonials" title ="What Student Says"/>
        <Testimonials/>
        <Title subtitle ="Contact Us" title ="Get in Touch"/>
        <Contact/>
        <Footer/>
      </div>
      <VideoPlayer playState = {playState} setPlayState={setPlayState}/>
    </>
  )
}

export default App
