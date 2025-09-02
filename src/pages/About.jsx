import React from 'react';
import './about.css';
import Card from './card';
import mern from '../assets/mern.png';
import java from '../assets/jav.png';
import sql from '../assets/sql.png';
import { motion } from 'framer-motion';

function About() {
  // Left info animation
  const leftVariant = {
    hidden: { opacity: 0, rotateY: -15, x: -50 },
    visible: { 
      opacity: 1, 
      rotateY: 0, 
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  // Right cards animation with stagger
  const cardVariant = {
    hidden: { opacity: 0, y: 50, rotateX: 10 }, // NO scale to prevent shrinking
    visible: custom => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.8, ease: "easeOut", delay: custom * 0.2 }
    })
  };

  const cardData = [
    { img: java, title1: "Java", title2: "DSA" },
    { img: mern, title1: "Mern Stack", title2: "Developer" },
    { img: sql, title1: "Structured Query", title2: "Language" }
  ];

  return (
    <motion.div
      id='about'
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      className="about-container"
    >
      {/* Left info */}
      <motion.div
        className="leftabout"
        variants={leftVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <div className="circleline">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>

        <div className="aboutdetail">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li><span>NAME : </span>Anubhav Sahu</li>
              <li><span>AGE : </span>21</li>
              <li><span>GENDER : </span>MALE</li>
              <li><span>LANGUAGE : </span>ENGLISH,HINDI</li>
            </ul>
          </div>

          <div className="education">
            <h1>Education</h1>
            <ul>
              <li><span>DEGREE : </span>B.TECH</li>
              <li><span>BRANCH : </span>CSE</li>
              <li><span>CGPA : </span>7.6</li>
            </ul>
          </div>

          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>JAVA</li>
              <li>DSA</li>
              <li>MERN STACK</li>
              <li>SQL</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Right cards */}
      <motion.div
        className="rightabout"
      >
        {cardData.map((card, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            style={{ flexShrink: 0, width: "70%" }} // preserve card width
          >
            <Card title1={card.title1} title2={card.title2} img={card.img}/>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default About;
