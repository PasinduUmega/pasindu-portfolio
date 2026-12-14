import * as THREE from 'three';
import { gsap } from 'gsap';
import Lenis from 'lenis';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// the engine looks these up on window, and runs without any of them
window.THREE = THREE;
window.gsap = gsap;
window.Lenis = Lenis;

// no StrictMode: it would mount the 3D scene twice in development
createRoot(document.getElementById('root')).render(<App />);
