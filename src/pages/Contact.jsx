import React from 'react';
import './contact.css';
import con from '../assets/contact.png';
import { motion } from 'framer-motion';

function Contact() {
  // Unique "dynamic 3D-like" animation
  const dynamicVariant = {
    hidden: { 
      opacity: 0, 
      y: 50, 
      scale: 0.8, 
      rotate: 5, 
      skewY: 10 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      rotate: 0, 
      skewY: 0,
      transition: { 
        duration: 0.8, 
        ease: 'easeOut' 
      } 
    }
  };

  return (
    <div id='contact'>
      {/* Left image */}
      <motion.div
        className="leftcontact"
        variants={dynamicVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <img src={con} alt="Contact" />
      </motion.div>

      {/* Right form */}
      <motion.div
        className="rightcontact"
        variants={dynamicVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <form action="https://formspree.io/f/xpwjlbbp" method='post'>
          <input type="text" placeholder='Enter your name' required name='UserName' className='clss' />
          <input type='email' placeholder='Enter your email' required name='Email' className='clss'/>
          <textarea name="message" id="textarea"  placeholder='Your message' className='clss'></textarea>
          <input type="submit" id='btn'/>
        </form>
      </motion.div>
    </div>
  );
}

export default Contact;
