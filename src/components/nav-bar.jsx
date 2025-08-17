import React, { useEffect, useState } from 'react'
import {Link} from 'react-scroll'
import './nab-bar.css'
import logo from './images/logo.png'
import menu from './images/menu-icon.png'

const NavBar = () => {
    const [stickey , setStickey] =useState(false);
    useEffect(()=>{
           window.addEventListener('scroll',()=>{
            window.scrollY >50?setStickey(true):setStickey(false)
           })
    },[]);
    const [mobileMenu , setMobileMenu] = useState(false);
    function toggleMenu(){
       mobileMenu? setMobileMenu(false):setMobileMenu(true)
    }
  return (
    <nav className={`container ${stickey? 'dark-nav':''}`}>
        <img className='logo' src={logo}/>
        <ul className={mobileMenu?"":'hide-mobile-menu'}>
            <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link></li>
            <li><Link to='program' smooth={true} offset={-260} duration={500}>Program</Link></li>
            <li><Link to='about' smooth={true} offset={-150} duration={500}>About US</Link></li>
            <li><Link to='campus' smooth={true} offset={-260} duration={500}>Campus</Link></li>
            <li><Link to='testimonials' smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
            <li><Link to='contact' smooth={true} offset={-260} duration={500}className='btn'>Contact us</Link></li>
        </ul>
        <img src={menu} className='menu-icon' onClick={toggleMenu} alt="" />
    </nav>
  )
}

export default NavBar
