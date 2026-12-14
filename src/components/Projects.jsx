import { useState } from 'react';
import { PROJECTS } from '../data.js';
import { ARROW, cardCover } from '../lib.js';
import { Raw, Chips, imgFail } from './Svg.jsx';

const TAGNAMES = { web: 'Web', mobile: 'Mobile', backend: 'Backend', ml: 'ML', iot: 'IoT' };

// column spans (out of 12) for a mixed, magazine-style grid
function spans(n) {
  const out = []; const pats = [[7, 5], [4, 4, 4], [5, 7]]; let i = 0, rem = n;
  while (rem > 0) {
    let row; if (rem === 1) row = [12]; else if (rem === 2) row = [6, 6]; else if (rem === 4) row = [7, 5]; else row = pats[i % 3];
    if (row.length > rem) row = [6, 6]; out.push(...row); rem -= row.length; i++;
    if (rem === 4) { out.push(5, 7); rem -= 2; i++; }
  }
  return out;
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const used = Object.keys(TAGNAMES).filter(t => PROJECTS.some(p => p.tags.includes(t)));
  const list = PROJECTS.filter(p => filter === 'all' || p.tags.includes(filter));
  const sp = filter === 'all' ? spans(list.length) : list.map((_, i) => (list.length % 2 === 1 && i === list.length - 1) ? 12 : 6);

  return (
    <section className="sec" id="projects" data-theme="light" aria-labelledby="projTitle">
      <div className="wrap">
        <div className="proj__head">
          <div data-reveal>
            <h2 className="sec-title" id="projTitle">My latest <em>projects</em></h2>
            <p className="sec-sub" id="projSub">{PROJECTS.length} projects, newest first. Click a card for details.</p>
          </div>
          <div className="filters" id="filters" role="group" aria-label="Filter projects" data-reveal>
            {[['all', 'All'], ...used.map(t => [t, TAGNAMES[t]])].map(([k, l]) => (
              <button type="button" key={k} data-f={k} aria-pressed={k === filter} onClick={() => setFilter(k)}>{l}</button>
            ))}
          </div>
        </div>
        {/* clicks and Enter on a card open the modal (handled in engine.js) */}
        <div className="pgrid" id="pgrid">
          {list.map((p, i) => (
            <article className="card pcard" key={p.id} style={{ '--span': sp[i] }} role="button" tabIndex={0} data-id={p.id}
              aria-label={`Open project details: ${p.title}`} data-reveal>
              <div className="pcard__img">
                <img src={cardCover(p)} alt={`Cover for ${p.short}`} loading="lazy" width="1000" height="625" onError={imgFail(p.id)} />
                <span className="badge">{p.year}</span>
              </div>
              <div className="pcard__body">
                <span className="pcard__meta mono">{p.kind} / {p.cat}</span>
                <h3>{p.title}</h3>
                <p className="pcard__desc">{p.desc}</p>
                <div className="pcard__foot"><Chips items={p.tech.slice(0, 3)} /><Raw className="arrow" aria-hidden="true" html={ARROW} /></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
