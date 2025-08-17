import React from 'react'
import './hero.css'
import dark_arrow from './images/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
        <div className="hero-text">
            <h1>We Ensure better education for a better world</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque fugit recusandae ea! Perspiciatis eius harum ducimus iusto pariatur, delectus doloremque molestias tempore ratione?</p>
            <button  className='btn'>Explore more <img src={dark_arrow}  /></button>
        </div>
      
    </div>
  )
}

export default Hero
