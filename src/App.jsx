import { useEffect } from 'react';
import { startEngine } from './engine.js';
import { Loader, Nav } from './components/Chrome.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Gallery from './components/Gallery.jsx';
import Journey from './components/Journey.jsx';
import { Contact, Footer } from './components/Contact.jsx';
import Modal from './components/Modal.jsx';

export default function App() {
  // the 3D scene, smooth scroll and animations start once the markup is on the page
  useEffect(() => { startEngine(); }, []);

  return (
    <>
      <Loader />
      <div className="progress" id="progress" aria-hidden="true"></div>
      <canvas id="gl" aria-hidden="true"></canvas>
      <canvas id="trail" aria-hidden="true"></canvas>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Gallery />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Modal />
    </>
  );
}
