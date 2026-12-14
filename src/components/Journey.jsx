import { TIMELINE } from '../data.js';

export default function Journey() {
  return (
    <section className="sec" id="journey" data-theme="dark" aria-labelledby="tlTitle">
      <div className="wrap">
        <div data-reveal>
          <h2 className="sec-title" id="tlTitle">Education &amp; <em>journey</em></h2>
          <p className="sec-sub">Where I study and what I built along the way.</p>
        </div>
        <ol className="tl" id="tl">
          <span className="tl__track" aria-hidden="true"></span>
          <span className="tl__fill" id="tlFill" aria-hidden="true"></span>
          {TIMELINE.map(t => (
            <li key={t.when + t.title}>
              <span className="tl__when">{t.when}</span>
              <span className="tl__dot" aria-hidden="true"></span>
              <div>
                <h3>{t.title}</h3>
                <p className="tl__sub">{t.sub}</p>
                <p className="tl__desc">{t.desc}</p>
                <ul className="chips">{t.tags.map(x => <li className="chip" key={x}>{x}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
