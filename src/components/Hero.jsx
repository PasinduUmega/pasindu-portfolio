import { PERSON } from '../data.js';

// each word sits in a mask so the intro can slide it up
const words = t => t.split(' ').flatMap((w, i) => [i ? ' ' : null, <span className="w" key={i}><span>{w}</span></span>]);

export default function Hero() {
  const [a, b, c] = PERSON.lead;
  return (
    <section className="hero" id="home" data-theme="light" aria-label="Introduction">
      <div className="hero__lead">
        <span className="hero__dash" id="heroDash"></span>
        <p id="heroLead">{words(a)} <span className="dim">{words(b)}</span> {words(c)}</p>
      </div>
      <div className="hero__portrait" id="portraitBox">
        <img id="portraitImg" src="assets/portrait.webp" alt={`Portrait of ${PERSON.full}`} decoding="async" />
      </div>
      <div className="hero__tag" aria-hidden="true"><span id="heroTag">{PERSON.tagline}</span><i id="heroLine"></i></div>
      <h1 className="hero__name" id="heroName" aria-label={PERSON.full}>
        <em aria-hidden="true">{PERSON.surname}</em>
        {PERSON.first.split('').map((l, i) => <span className="l" aria-hidden="true" key={i}>{l}</span>)}
      </h1>
      <div className="hero__cue" aria-hidden="true">Scroll <i></i></div>
    </section>
  );
}
