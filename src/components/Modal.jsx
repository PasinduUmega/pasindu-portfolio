// Project details dialog. The engine fills it in and opens it (openModal in engine.js),
// so it can be opened from the cards, the fallback list and the 3D gallery alike.
export default function Modal() {
  return (
    <>
      <div className="modal" id="modal" hidden>
        <div className="modal__scrim" data-close></div>
        <div className="modal__card" role="dialog" aria-modal="true" aria-labelledby="mTitle" data-lenis-prevent tabIndex={-1} id="mCard">
          <button className="modal__close" data-close aria-label="Close project details">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <div className="modal__img"><img id="mImg" alt="" /></div>
          <div className="modal__body">
            <span className="mono" id="mMeta" style={{ color: '#a79fc2' }}></span>
            <h3 id="mTitle"></h3>
            <p id="mDesc"></p>
            <h4 className="mono">Key features</h4>
            <ul className="modal__feats" id="mFeats"></ul>
            <h4 className="mono">Technologies</h4>
            <ul className="chips" id="mTech"></ul>
            <div className="modal__actions" id="mActions"></div>
          </div>
        </div>
      </div>
      <div className="toast" id="toast" role="status" aria-live="polite"></div>
    </>
  );
}
