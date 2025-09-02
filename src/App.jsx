import React from 'react'
import Nav from'./pages/Nav';
import Home from './pages/Home'
import About from './pages/About';
import Project from './pages/Project';
import Contact from './pages/Contact';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {


  return (
    <>
      <Nav/>
      <Home/>
      <About/>
      <Project/>
      <Contact/>
    </>
  )
}

export default App
