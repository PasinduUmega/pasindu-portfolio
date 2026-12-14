/* =====================================================================
   EDITABLE CONTENT. Change the data below; the React app renders from it.
   Images live in public/assets/ (portrait, logos, project covers).
   ===================================================================== */

export const PERSON = {
  full: 'Pasindu Umega',
  first: 'PASINDU',
  surname: 'Umega',
  role: 'Full Stack Developer',
  tagline: 'Code. Create. Innovate.',
  lead: ['I build full stack apps', 'with Spring Boot, React and Flutter,', 'from the API to the screen.'],
  location: 'Moratuwa, Sri Lanka',
  university: 'SLIIT',
  degree: 'BSc (Hons) in Information Technology',
  graduation: '2028 (expected)',           // TODO: confirm
  status: 'Open to internships',           // TODO: confirm
  focus: 'Backend and mobile',
  aboutStatement: 'I am an IT undergraduate who builds software that <em class="it">runs end to end.</em>',
  about: [
    'I study Information Technology at SLIIT in Sri Lanka. Most of my work is Java and Spring Boot on the backend, with React on the web and Flutter on mobile.',
    'My recent projects range from a microservices ride-hailing platform with JWT auth and Docker, to a food delivery app with PayPal checkout, to an Arduino water tank controller.'
  ],
  year: 2026,
  footerLine: 'Designed with passion. Built with code.'
};

/* Portrait measurements from assets/portrait.webp (filled in by the image script) */
export const PORTRAIT = { ratio: 0.5077, headX: 0.464, headY: 0.133, neckY: 0.241 };

export const DO = [
  { icon:'server', title:'Backend APIs', text:'REST services in Spring Boot and Express with validation, JWT auth and clean layers.' },
  { icon:'layers', title:'Microservices', text:'Independent services, one database each, wired together with Docker Compose.' },
  { icon:'layout', title:'Web frontends', text:'React and Tailwind interfaces that talk to my own APIs.' },
  { icon:'phone',  title:'Mobile apps',   text:'Flutter and React Native apps with cart, checkout and payments.' },
  { icon:'database', title:'Data modelling', text:'MongoDB and JPA schemas, plus file storage when the brief asks for it.' },
  { icon:'chip',   title:'IoT prototypes', text:'Arduino builds that read sensors and control hardware.' }
];

export const SKILLS = [
  { icon:'code',     name:'Languages',      items:['Java','JavaScript','TypeScript','Dart','C++ (Arduino)','HTML','CSS'] },
  { icon:'layout',   name:'Frontend',       items:['React','Tailwind CSS','Vite','React Query','React Hook Form','Framer Motion'] },
  { icon:'server',   name:'Backend',        items:['Spring Boot','Spring Security','Spring Data','Node.js','Express','REST APIs','JWT'] },
  { icon:'phone',    name:'Mobile',         items:['Flutter','React Native','WebView payments'] },
  { icon:'database', name:'Databases',      items:['MongoDB','Spring Data JPA','H2','File-based storage'] },
  { icon:'chip',     name:'ML and IoT',     items:['Arduino','Sensors','ML model front ends'] },
  { icon:'wrench',   name:'Tools',          items:['Git','GitHub','GitHub Actions','Docker','Docker Compose','Maven','Postman','Netlify','Railway'] },
  { icon:'brain',    name:'Concepts',       items:['Microservices','OOP','Data structures and algorithms','MVC','CI','Payment integration'] }
];

export const SPHERE = ['Java','Spring Boot','JavaScript','TypeScript','React','Tailwind','Node.js','Express','Flutter','Dart','React Native','MongoDB',
  'JPA','H2','Docker','Maven','Git','GitHub Actions','JWT','REST','Microservices','Arduino','C++','Vite','PayPal API','Postman'];


/* ---------------------------------------------------------------------
   PROJECT IMAGES (the easy way)
   1. Put a screenshot in the folder  assets/projects/
      (landscape works best, about 1600x1000; .jpg, .png or .webp)
   2. Type its file name next to the project below, e.g.  ridelink: 'ridelink.jpg'
   3. Save and refresh. The card, the popup and the 3D gallery all use it.
   Leave it as '' to keep the generated cover art. A wrong or missing
   file name is safe: the page falls back to the generated art.
   --------------------------------------------------------------------- */
export const PROJECT_IMAGES = {
  ridelink:  'ridelink.jpg',
  foodrush:  'foodrush.jpg',
  wildfire:  'wildfire.jpg',
  watertank: 'watertank.jpg',
  apartment: 'apartment.jpg',
  grocery:   'grocery.jpg'
};

/* Projects. You can also set image:'assets/any/path.jpg' directly on a project. */
export const PROJECTS = [
  { id:'ridelink', title:'RideLink: ride-hailing microservices', short:'RideLink', year:2026, kind:'Individual project', cat:'Backend and microservices', tags:['backend'],
    art:'route', pal:['#0d0f2e','#3a27b8','#8b3dff','#ffd166'], image:'',
    desc:'A ride-hailing platform split into four Spring Boot services: accounts, drivers and vehicles, ride management, and fare payments. Each service owns its own MongoDB database and validates the JWT issued by the account service.',
    feats:['Four independently deployable Spring Boot 3 services','One MongoDB database per service, no shared schema','JWT (HS256) issued by the account service and validated by the others','Ride request, matching and trip lifecycle','Fare calculation, payments and refunds (simulated gateway)','Docker Compose stack and GitHub Actions matrix build per service'],
    tech:['Java 17','Spring Boot 3','MongoDB 7','JJWT','Docker','GitHub Actions','Maven'],
    gh:'https://github.com/PasinduUmega/RideLink---AD-project---IT3130' },
  { id:'foodrush', title:'Food Rush: food delivery app', short:'Food Rush', year:2026, kind:'Individual project', cat:'Mobile app', tags:['mobile','backend','web'],
    art:'phone', pal:['#1a0b12','#b8235a','#ff7a45','#ffd166'], image:'',
    desc:'A Flutter food delivery app backed by an Express and MongoDB API. Users move from cart to checkout and pay with PayPal, cash on delivery or a demo online banking flow, then get a receipt.',
    feats:['Cart, checkout and payment method selection','PayPal approval in a WebView with capture on return','Cash on delivery and demo online banking flows','Receipt screen that polls the API until the receipt is ready','Same REST API shared by Flutter, React Native and a Vite web client','Backend deployed on Railway, web front end on Netlify'],
    tech:['Flutter','Dart','Node.js','Express','MongoDB','PayPal API','React Native','Vite'],
    gh:'https://github.com/PasinduUmega/Mobile-App---Food-_Delivery-Management-' },
  { id:'wildfire', title:'Wildfire risk prediction (front end)', short:'Wildfire ML', year:2026, kind:'Individual project', cat:'Machine learning', tags:['ml','web'],
    art:'flame', pal:['#1b0a06','#7a1d0c','#ff5a1f','#ffc24b'], image:'',
    desc:'The web front end for a wildfire machine learning model. I built the interface where users enter conditions and see the predicted fire risk. TODO: confirm details and add the repo link.',
    feats:['Input form for the model features','Clear risk result view','Charts for the prediction output','Responsive layout for phone and desktop','Built to connect to the model API','TODO: replace with the real feature list'],
    tech:['HTML','CSS','JavaScript'],
    gh:'' },
  { id:'watertank', title:'Smart water tank controller', short:'Water tank IoT', year:2026, kind:'Individual project', cat:'IoT and Arduino', tags:['iot'],
    art:'sensor', pal:['#04141f','#0b4f6c','#1fb6ff','#9cf6ff'], image:'',
    desc:'An Arduino system that monitors the water level in a tank and controls the pump. TODO: confirm sensors, parts and features, and add the repo link.',
    feats:['Reads the tank water level','Switches the pump on and off','Shows the current level','Prevents overflow and dry running','Runs on an Arduino board','TODO: replace with the real feature list'],
    tech:['Arduino','C++'],
    gh:'' },
  { id:'apartment', title:'Apartment sales and management system', short:'Apartment sales', year:2025, kind:'Individual project', cat:'Full stack web', tags:['web','backend'],
    art:'building', pal:['#0b1020','#23306b','#5b7cff','#c7d2ff'], image:'',
    desc:'A web system for selling and managing apartments, with a Spring Boot REST API and a React front end. It covers listings, bookings, payments with installment plans, inventory and feedback.',
    feats:['Apartment listings with full CRUD','Booking and reservation management','Payment tracking with installment plans','Inventory and maintenance tracking','User accounts and feedback','React 18 UI with Tailwind, React Query and Framer Motion'],
    tech:['Java 17','Spring Boot','Spring Data JPA','H2','React','TypeScript','Tailwind CSS'],
    gh:'https://github.com/PasinduUmega/Web-based-Apartment-Sales-System-' },
  { id:'grocery', title:'Online grocery system', short:'Online grocery', year:2025, kind:'Group project', cat:'Full stack web', tags:['web','backend'],
    art:'basket', pal:['#06170e','#0f5132','#2fbf71','#d9f99d'], image:'',
    desc:'An online grocery store with a Spring Boot backend and an HTML, CSS and JavaScript front end. Data is stored in files, and the admin side manages products and users.',
    feats:['Product catalogue and cart','User sign up, login and profile','Customer feedback and quick feedback','Admin dashboard for products and users','File-based storage for items, users and feedback','Merge sort utility for ordering products'],
    tech:['Java','Spring Boot','HTML','CSS','JavaScript','Maven'],
    gh:'https://github.com/PasinduUmega/Online_Grocery_System' }
];

export const TIMELINE = [
  { when:'Apr – May 2025', title:'First builds', sub:'Online grocery system, group project', desc:'A Spring Boot grocery store with file-based storage, an admin dashboard and a custom merge sort, built with my team.', tags:['Java','Spring Boot','HTML','CSS'] },
  { when:'Oct 2025', title:'Full stack web', sub:'Apartment sales system', desc:'A Spring Boot REST API with a React front end for listings, bookings and installment payments.', tags:['Spring Boot','React','JPA'] },
  { when:'2026', title:'Mobile, ML and IoT', sub:'Food Rush, Wildfire ML, Smart water tank', desc:'A Flutter food delivery app with PayPal checkout, a wildfire prediction front end, and an Arduino water tank controller.', tags:['Flutter','Express','Arduino'] },
  { when:'Sep – Oct 2026', title:'Microservices', sub:'RideLink, IT3130 module project', desc:'Four Spring Boot services with separate MongoDB databases, JWT auth, Docker Compose and CI.', tags:['Microservices','Docker','JWT'] },
  { when:'Now – 2028', title:'BSc (Hons) in Information Technology', sub:'Sri Lanka Institute of Information Technology (SLIIT)', desc:'Undergraduate building depth in software engineering, full stack and mobile development, and databases. Expected graduation: 2028.', tags:['SLIIT','Java','OOP','DSA'] },
  { when:'Next', title:'Internship', sub:'Open to opportunities', desc:'Looking for an internship where I can apply my skills, learn from experienced engineers and contribute to real software.', tags:['Software engineering','Full stack'] }
];

export const CONTACT = {
  email: 'pasinduumega911@gmail.com',
  phone: '070 178 1851',
  whatsapp: 'https://wa.me/94701781851',
  github: 'https://github.com/PasinduUmega',
  linkedin: 'https://www.linkedin.com/feed/',   // TODO: replace with your profile link, e.g. 'https://www.linkedin.com/in/your-name/'
  location: 'Moratuwa, Sri Lanka'
};

/* sorted newest first; PROJECT_IMAGES file names become asset paths */
PROJECTS.sort((a,b) => b.year - a.year);
PROJECTS.forEach(p => { const f = (PROJECT_IMAGES[p.id] || '').trim(); if(!p.image && f) p.image = /[\/]/.test(f) ? f : 'assets/projects/' + f; });
