import { PROJECTS } from '../data.js';
import { galCover } from '../lib.js';
import { imgFail } from './Svg.jsx';

const pad = n => String(n).padStart(2, '0');

export default function Gallery() {
  return (
    <section className="sec gal" id="gallery" data-theme="dark" aria-labelledby="galTitle">
      <div className="gal__pin" id="galPin">
        <div className="wrap gal__head">
          <h2 className="sec-title" id="galTitle">Project <em>gallery</em></h2>
          <p>Scroll to move through the projects. Click a cover to open it.</p>
        </div>
        {/* the WebGL scene draws the curved covers into this stage */}
        <div className="gal__stage" id="galStage"></div>
        {/* fallback list, shown when WebGL is not available */}
        <ul className="gal__list" id="galList">
          {PROJECTS.map(p => (
            <li key={p.id}><button type="button" data-id={p.id}>
              <img src={p.image || galCover(p).toDataURL('image/jpeg', .85)} alt={`Cover for ${p.short}`} loading="lazy" width="720" height="900" onError={imgFail(p.id, 1)} />
              <span>{p.title}</span>
            </button></li>
          ))}
        </ul>
        <div className="wrap gal__cap">
          <div aria-live="polite"><h3 id="galCapTitle"></h3><span className="mono" id="galCapMeta"></span></div>
          <div className="gal__nav">
            <button className="rbtn" id="galPrev" aria-label="Previous project"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18 9 12l6-6" /></svg></button>
            <span className="gal__count" id="galCount">01 / {pad(PROJECTS.length)}</span>
            <button className="rbtn" id="galNext" aria-label="Next project"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m9 18 6-6-6-6" /></svg></button>
          </div>
        </div>
        <div className="gal__hits" id="galHits">
          {PROJECTS.map((p, i) => <button className="gal__hit" data-i={i} key={p.id} aria-label={`Open project: ${p.title}`}></button>)}
        </div>
      </div>
    </section>
  );
}
