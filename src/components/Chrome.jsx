import { PERSON } from '../data.js';
import { Raw } from './Svg.jsx';
import { EXT } from '../lib.js';

const LINKS = ['home', 'about', 'skills', 'projects', 'gallery', 'journey'];
const label = s => s[0].toUpperCase() + s.slice(1);

export function Loader() {
  return (
    <div className="loader" id="loader" aria-hidden="true">
      <div className="loader__in">
        <img className="loader__logo" src="assets/logo-full.webp" alt="" width="1040" height="400" />
        <div className="loader__bar"><i id="loaderBar"></i></div>
        <div className="loader__pct" id="loaderPct">0%</div>
      </div>
    </div>
  );
}

export function Nav() {
  return (
    <>
      <header className="nav" id="nav">
        <a className="nav__logo" href="#home" aria-label={`${PERSON.full}, back to top`}>
          <img src="assets/logo-mark.webp" alt="" width="60" height="60" />
        </a>
        <nav className="nav__pill" aria-label="Primary">
          <span className="nav__hl" id="navHl" aria-hidden="true"></span>
          {LINKS.map(s => <a key={s} href={'#' + s} data-sec={s}>{label(s)}</a>)}
        </nav>
        <div className="nav__right">
          <span className="avail avail-nav"><span className="dot"></span><span>{PERSON.status}</span></span>
          <a className="btn nav__cta" href="#contact">Contact me <Raw as="span" style={{ display: 'contents' }} html={EXT} /></a>
          <button className="btn nav__menu" id="menuBtn" aria-expanded="false" aria-controls="mmenu">Menu</button>
        </div>
      </header>

      <div className="mmenu" id="mmenu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
        <button className="btn mmenu__close" id="menuClose">Close</button>
        <ol>{[...LINKS, 'contact'].map(s => <li key={s}><a href={'#' + s}>{label(s)}</a></li>)}</ol>
        <div className="mmenu__foot"><span className="dot"></span><span>{PERSON.status}</span></div>
      </div>
    </>
  );
}
