import React from 'react'
import './about.css'
import about_img from '../images/about.png'
import play_icon from '../images/play-icon.png'
const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img}  className='about-img'/>
            <img src={play_icon}  className='play-icon' onClick={()=>setPlayState(true)}/>
        </div>
        <div className="about-right">
      <h3>About University</h3>
      <h2>Nurturing Tomorrow's Leaders Today</h2>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Velit, exercitationem amet? Illo, deleniti. Temporibus, rerum ipsa! Illum natus eveniet dolores necessitatibus aut eligendi? Nemo officia harum earum deserunt illum, nisi laboriosam iusto consequuntur iure?</p>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Velit, exercitationem amet? Illo, deleniti. Temporibus, rerum ipsa! Illum natus eveniet dolores necessitatibus aut eligendi? Nemo officia harum earum deserunt illum, nisi laboriosam iusto consequuntur iure?</p><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Velit, exercitationem amet? Illo, deleniti. Temporibus, rerum ipsa! Illum natus eveniet dolores necessitatibus aut eligendi? Nemo officia harum earum deserunt illum, nisi laboriosam iusto consequuntur iure?</p>
      </div>
    </div>
    
  )
}

export default About
