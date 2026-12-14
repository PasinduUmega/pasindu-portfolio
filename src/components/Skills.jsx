import { SKILLS, SPHERE } from '../data.js';
import { icon, logo, esc } from '../lib.js';
import { Raw, Chips } from './Svg.jsx';

export default function Skills() {
  return (
    <section className="sec" id="skills" data-theme="light" aria-labelledby="skillsTitle">
      <div className="wrap">
        <div className="skills__head">
          <div data-reveal>
            <h2 className="sec-title" id="skillsTitle">Skills &amp; <em>tools</em></h2>
            <p className="sec-sub">Languages, frameworks and tools I have used in real coursework and personal projects.</p>
            <p className="hint mono">Hover over the sphere to turn it.</p>
          </div>
          <div className="sphere" id="sphere" aria-label="Skill cloud">
            <ul id="sphereList">{SPHERE.map(s => <Raw as="li" key={s} html={logo(s) + esc(s)} />)}</ul>
          </div>
        </div>
        <div className="groups" id="groups">
          {SKILLS.map(g => (
            <article className="card group" data-reveal data-tilt key={g.name}>
              <Raw className="ico" html={icon(g.icon)} /><h3>{g.name}</h3><Chips items={g.items} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
