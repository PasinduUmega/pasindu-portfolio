import { PERSON, CONTACT as C } from '../data.js';
import { EXT } from '../lib.js';
import { Raw } from './Svg.jsx';

const Ext = () => <Raw style={{ display: 'contents' }} html={EXT} />;
const out = { target: '_blank', rel: 'noopener' };

function Card({ k, v, copy, ph }) {
  return (
    <div className="card ccard" data-reveal>
      <div style={{ minWidth: 0 }}>
        <span className="ccard__k mono">{k}</span>
        <span className={'ccard__v' + (v ? '' : ' ph')}>{v || ph}</span>
      </div>
      {/* copy buttons are handled by the engine's delegated click listener */}
      {v && copy && <button className="copy" data-copy={v} data-label={k.toLowerCase()}>Copy</button>}
    </div>
  );
}

export function Contact() {
  return (
    <section className="sec" id="contact" data-theme="dark" aria-labelledby="contactTitle">
      <div className="wrap">
        <h2 className="contact__title" id="contactTitle" data-reveal>Open to internships.<br /><em className="it">Let's build something meaningful.</em></h2>
        <p className="sec-sub" data-reveal>I'm always interested in new opportunities, projects and collaborations. Reach out through any channel below.</p>
        <div className="ccards" id="ccards">
          <Card k="Email" v={C.email} copy ph="Add your email in CONTACT" />
          <Card k="Phone" v={C.phone} copy ph="Add your phone in CONTACT" />
          <Card k="Location" v={C.location} />
        </div>
        <div className="contact__btns" id="cbtns" data-reveal>
          {C.whatsapp && <a className="btn btn--white" href={C.whatsapp} {...out}>WhatsApp <Ext /></a>}
          {C.github && <a className="btn btn--line" href={C.github} {...out}>GitHub <Ext /></a>}
          {C.linkedin && <a className="btn btn--line" href={C.linkedin} {...out}>LinkedIn <Ext /></a>}
          {C.email && <a className="btn btn--line" href={'mailto:' + C.email}>Email me</a>}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot" id="footer" data-theme="dark">
      <div className="wrap">
        <div className="foot__cols">
          <div><h4 className="mono">Menu</h4><ul>
            {['home', 'about', 'skills', 'projects', 'journey', 'contact'].map(s => <li key={s}><a href={'#' + s}>{s[0].toUpperCase() + s.slice(1)}</a></li>)}
          </ul></div>
          <div><h4 className="mono">Social</h4><ul id="fSocial">
            {C.github && <li><a href={C.github} {...out}>GitHub</a></li>}
            {C.linkedin && <li><a href={C.linkedin} {...out}>LinkedIn</a></li>}
            {C.whatsapp && <li><a href={C.whatsapp} {...out}>WhatsApp</a></li>}
          </ul></div>
          <div><h4 className="mono">Contact</h4><ul id="fContact">
            {C.email && <li>{C.email}</li>}
            {C.phone && <li>{C.phone}</li>}
            <li>{C.location}</li>
            <li className="foot__avail"><span className="dot"></span>{PERSON.status}</li>
          </ul></div>
        </div>
        <div className="foot__legal mono"><span id="fLegal">© {PERSON.year} {PERSON.full}. All Rights Reserved.</span><span id="fTag">{PERSON.footerLine}</span></div>
      </div>
      <p className="foot__mark" aria-hidden="true" id="fMark">{PERSON.full}</p>
    </footer>
  );
}
