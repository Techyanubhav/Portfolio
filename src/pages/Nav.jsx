import React from 'react'
import './nav.css'
import {Link} from "react-scroll";
import { useRef } from 'react';

function Nav() {
  let menu = useRef();
    let mobile = useRef();
  return (
    <nav >
      <h1>PORTFOLIO</h1>
      <ul className='Desktop'>
        <Link to='home' spy={true} smooth={true} duration={1000} activeClass='active'><li>Home</li></Link> 
        <Link to='about' spy={true} smooth={true} duration={1000} activeClass='active'><li>About</li></Link>
        <Link to='project' spy={true} smooth={true} duration={1000} activeClass='active'><li>Project</li></Link>
        <Link to='contact' spy={true} smooth={true} duration={1000} activeClass='active'><li>Contact us</li></Link>
      </ul>
      
     <div className="hamburg" ref={menu} onClick={()=>{
         mobile.current.classList.toggle("activemobile");
         menu.current.classList.toggle("activeham");
      }}>
       <div className="ham"></div>
       <div className="ham"></div>
       <div className="ham"></div>
     </div>

      <ul className='Mobile' ref={mobile}>
        <Link to='home' spy={true} smooth={true} duration={1000} activeClass='active'><li>Home</li></Link> 
        <Link to='about' spy={true} smooth={true} duration={1000} activeClass='active'><li>About</li></Link>
        <Link to='project' spy={true} smooth={true} duration={1000} activeClass='active'><li>Project</li></Link>
        <Link to='contact' spy={true} smooth={true} duration={1000} activeClass='active'><li>Contact</li></Link>
      </ul>
    </nav>

    
  )
}

export default Nav;
