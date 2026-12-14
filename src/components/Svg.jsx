import { logo, esc } from '../lib.js';

// Renders a trusted SVG string from lib.js (our own icon markup) inside a tag.
export function Raw({ as: Tag = 'span', html, ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A skill chip with its brand logo (or a line icon) in front of the name.
export function Chip({ name }) {
  return <li className="chip" dangerouslySetInnerHTML={{ __html: logo(name) + esc(name) }} />;
}

export function Chips({ items }) {
  return <ul className="chips">{items.map(i => <Chip key={i} name={i} />)}</ul>;
}

export const imgFail = (id, tall) => e => window.__imgFail && window.__imgFail(e.currentTarget, id, tall);
