import React, { useState } from 'react'
import './contact.css'
import msg_icon from '../images/msg-icon.png'
import mail_icon from '../images/mail-icon.png'
import phone_icon from '../images/phone-icon.png'
import location_icon from '../images/location-icon.png'
import white_arrow from '../images/white-arrow.png'
const Contact = () => {
  const [showSpan , setShowSpan] = useState(false);
    const handleSubmit = (e) => {
    e.preventDefault(); 
  };


  return (
    <div className='contact'>
        <div className="contact-col">
      <h3>Send us a message <img src={msg_icon} alt="" /></h3>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id vitae enim in libero eligendi, illo nobis? Labore aliquam possimus tempora ullam dicta officia facilis voluptate adipisci.</p>
      <ul>
        <li> <img src={mail_icon} alt="" />aharsh3039@gmail.com</li>
        <li> <img src={phone_icon} alt="" />+91 9736054697</li>
        <li> <img src={location_icon} alt="" />India, <br/>Himachal Pradesh</li>
      </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input type="text" name='name' placeholder='Enter your name' required/>
          <label htmlFor="phone">Phone Number</label>
          <input type="number" name='phone' placeholder='Phone number' required/>
          <label htmlFor="email">E-mail</label>
          <input type="text" name='email' placeholder='Email' required/>
          <label htmlFor="message">Write your message here</label>
          <textarea name="message" id="question" rows='6' placeholder='Enter your message' required></textarea>
          <button type='submit'onClick={()=>setShowSpan(true)} className='dark-btn btn'>Submit <img src={white_arrow} alt="" /></button>
        </form>
         {showSpan && <span >Submited...</span>}
      </div>
    </div>
  )
}

export default Contact
