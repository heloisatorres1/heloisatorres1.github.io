/**
 * Flow diagrams drawn with HTML boxes and CSS arrows (styles: .flow in src/styles.css).
 * Text reflows at any width, so the diagram stays readable on a phone and to screen readers.
 */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * @param {(string|[string, string])[]} boxes  steps in order: a label, or [label, how it is done]; the last is styled as the result
 * @param {object} [opts]
 * @param {number} [opts.loop]      index of a step that is repeated (shown with a "repeat" mark)
 * @param {string} [opts.loopLabel] text of that mark, e.g. "×2"
 * @param {string} [opts.label]     accessible name of the whole diagram
 */
export function flow(boxes, { loop, loopLabel = '', label = '' } = {}) {
  const items = boxes
    .map((b, i) => {
      const cls = ['flow-box', i === boxes.length - 1 ? 'flow-result' : '', i === loop ? 'flow-loop' : ''].filter(Boolean).join(' ');
      const mark = i === loop ? `<span class="flow-repeat">↻ ${esc(loopLabel)}</span>` : '';
      const [title, how] = Array.isArray(b) ? b : [b];
      const body = how
        ? `<span class="flow-body"><span class="flow-text">${esc(title)}</span>${mark}<span class="flow-how">${esc(how)}</span></span>`
        : `<span class="flow-text">${esc(title)}</span>${mark}`;
      return `<li class="${cls}"><span class="flow-n" aria-hidden="true">${i + 1}</span>${body}</li>`;
    })
    .join('');
  return `<div class="flow-wrap"><ol class="flow"${label ? ` aria-label="${esc(label)}"` : ''}>${items}</ol></div>`;
}

/**
 * Horizontal score bars, e.g. a result without and with a skill.
 * @param {{label: string, value: number}[]} rows
 * @param {number} max  the full score
 */
export function bars(rows, max) {
  const items = rows
    .map((r) => `<li><span class="bars-label">${esc(r.label)}</span><span class="bars-track"><span class="bars-fill" style="width:${Math.round((r.value / max) * 100)}%"></span></span><span class="bars-value">${r.value}/${max}</span></li>`)
    .join('');
  return `<ul class="bars">${items}</ul>`;
}

/** A few lines of code shown as a picture-sized block. */
export function snippet(lines) {
  return `<pre class="snippet"><code>${lines.map(esc).join('\n')}</code></pre>`;
}
