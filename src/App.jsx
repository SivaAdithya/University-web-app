import { useState } from 'react';

import Navbar from './Components/NavBar.jsx';
import Hero from './Components/Hero.jsx';
import Programs from './Components/Programs.jsx';
import Title from './Components/Title.jsx';
import About from './Components/About.jsx';
import Campus from './Components/Campus.jsx';
import Testimonials from './Components/Testimonials';
import Contact from './Components/Contact.jsx';
import Footer from './Components/Footer.jsx';

import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Title subtitle="Our program" title="What We Offer" />
      <Programs />
      <About />
      <Title subtitle="Gallery" title="Campus Photos" />
      <Campus />
      <Title subtitle="Testimonials" title="What Student Say" />
      <Testimonials />
      <Title subtitle="Contact us" title="Get In Touch" />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
