import React, { useState } from 'react';
import './home.css';
import globe from '../assets/globel.png';
import { Typewriter } from 'react-simple-typewriter';
import leetcode from '../assets/leetcode.png';
import linkedin from '../assets/link.png';
import github from '../assets/github.png';
import { motion } from "framer-motion";

function Home() {
  const [cursorStyle, setCursorStyle] = useState("");
    const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  function handleDelete() {
    setCursorStyle("🛸");
  }
  function handletype() {
    setCursorStyle("🚀");
  }

  return (
    <motion.div
      id='home'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="flex"
    >
      {/* Left Side */}
      <motion.div
        className="lefthome"
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: false }}
      >
        <div className="homedetails">
          <motion.div
            className="line1"
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            I'M
          </motion.div>

          <motion.div
            className="line2"
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            ANUBHAV SAHU
          </motion.div>

          <motion.div
            className="line3"
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Typewriter
              words={["Programmer", "Web Developer", "Problem Solver"]}
              loop={true}
              cursor
              cursorStyle={cursorStyle}
              typeSpeed={150}
              deleteSpeed={150}
              delaySpeed={700}
              onType={handletype}
              onDelete={handleDelete}
            />
          </motion.div>

          <motion.button
            className='butt'
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
         onClick={scrollToContact} >
            Hire Me
          </motion.button>
        </div>

        {/* Social Icons */}
        <motion.div
          className="social-icons"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a className="icon" href="https://github.com/TechyAnubhav" target="_blank" rel="noopener noreferrer">
            <motion.img whileHover={{ scale: 1.2 }} src={github} alt="GitHub" width="70" height="70" />
          </a>
          <a className="icon" href="https://leetcode.com/TechyAnubhav" target="_blank" rel="noopener noreferrer">
            <motion.img whileHover={{ scale: 1.2 }} src={leetcode} alt="LeetCode" width="70" height="70" />
          </a>
          <a className="icon" href="https://www.linkedin.com/in/anubhav-sahu-980b29253/" target="_blank" rel="noopener noreferrer">
            <motion.img whileHover={{ scale: 1.2 }} src={linkedin} alt="LinkedIn" width="70" height="70" />
          </a>
        </motion.div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        className="righthome"
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        <motion.img
          src={globe}
          alt="globe"
          initial={{ scale: 0.8 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1 }}
        />
      </motion.div>
    </motion.div>
  );
}

export default Home;
