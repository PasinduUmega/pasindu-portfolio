import { PERSON, DO } from '../data.js';
import { icon, esc } from '../lib.js';
import { Raw } from './Svg.jsx';

// statement words light up on scroll; an <em> stays one unit
function statementHtml(src) {
  const tmp = document.createElement('div'); tmp.innerHTML = src; let out = '';
  tmp.childNodes.forEach(n => {
    if (n.nodeType === 3) out += n.textContent.split(/(\s+)/).map(s => /\S/.test(s) ? `<span class="sw">${esc(s)}</span>` : s).join('');
    else { n.classList.add('sw'); out += n.outerHTML; }
  });
  return out;
}

const FACTS = [
  ['Role', PERSON.role], ['Location', PERSON.location], ['University', PERSON.university], ['Degree', PERSON.degree],
  ['Graduation', PERSON.graduation], ['Status', PERSON.status, true], ['Focus', PERSON.focus]
];

export default function About() {
  return (
    <section className="sec about" id="about" data-theme="dark" aria-labelledby="aboutTitle">
      <div className="wrap">
        <h2 className="kicker mono" id="aboutTitle">About me</h2>
        <div className="about__grid">
          <div>
            <Raw as="p" className="about__stmt" id="aboutStmt" html={statementHtml(PERSON.aboutStatement)} />
            {PERSON.about.map((t, i) => <p className="about__p" data-reveal key={i}>{t}</p>)}
            <div className="about__cta" data-reveal>
              <a className="btn btn--white" href="#projects">View projects</a>
              <a className="btn btn--line" href="#contact">Contact me</a>
            </div>
          </div>
          <div className="card facts" data-reveal>
            <dl id="facts">
              {FACTS.map(([k, v, ok]) => <div className="row" key={k}><dt>{k}</dt><dd className={ok ? 'ok' : undefined}>{v}</dd></div>)}
            </dl>
          </div>
        </div>
        <div className="do">
          <div className="do__head" data-reveal>
            <h3 className="sec-title">What I <em>do</em></h3>
            <p className="sec-sub">The kind of work I take on, based on the projects below.</p>
          </div>
          <div className="tiles" id="tiles">
            {DO.map(d => (
              <article className="card tile" data-reveal data-tilt key={d.title}>
                <Raw className="ico" html={icon(d.icon)} /><h3>{d.title}</h3><p>{d.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
