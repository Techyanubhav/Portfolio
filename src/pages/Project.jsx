import React from 'react';
import './project.css';
import Card from './card';
import stay from '../assets/stay.png';
import assistant from '../assets/assistant.png';
import portf from '../assets/portf.png';
import { motion } from 'framer-motion';

function Project() {
  const cards = [
    { title1: "StayFinder", title2: "", img: stay },
    { title1: "AI Assistant", title2: "", img: assistant },
    { title1: "PortFolio", title2: "", img: portf },
  ];

  // Unique variant: rotate + scale + opacity
  const cardVariant = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: custom => ({
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { 
        duration: 0.8, 
        ease: "easeOut", 
        delay: custom * 0.2 
      }
    })
  };

  return (
    <div id='project'>
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        Projects
      </motion.h1>

      <div className="slider">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            style={{ flexShrink: 0,width:"30%" }} 
          >
            <Card title1={card.title1} title2={card.title2} img={card.img} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Project;
