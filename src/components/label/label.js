export const LABEL_COLORS = ['Yellow', 'Blue', 'Purple', 'Green', 'Red', 'Light Blue', 'Light Green', 'White', 'Black'];
const cls = (c) => `lowi-label--${c.toLowerCase().replace(/\s+/g, '-')}`;

/**
 * Label Lowi: etiqueta de color («Nuevo», «Oferta»).
 * @param {{text?:string, color?:string, shadow?:boolean}} p
 */
export function createLabel({ text = 'Nuevo', color = 'Yellow', shadow = false } = {}) {
  const el = document.createElement('span');
  el.className = ['lowi-label', cls(color), shadow && 'lowi-label--shadow'].filter(Boolean).join(' ');
  el.textContent = text;
  return el;
}

const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

/**
 * Counter label Lowi: cuenta atrás de una oferta con fecha de fin real.
 * Con `end` se actualiza sola; sin `end` muestra los valores fijos que se le pasen.
 * @param {{text?:string, color?:string, shadow?:boolean, end?:Date|string, days?:number, hours?:number, minutes?:number, seconds?:number, showSeconds?:boolean}} p
 */
export function createCounterLabel({ text = 'Termina en', color = 'Yellow', shadow = false, end, days = 2, hours = 10, minutes = 30, seconds = 0, showSeconds = false } = {}) {
  const el = document.createElement('span');
  el.className = ['lowi-counter-label', cls(color), shadow && 'lowi-label--shadow'].filter(Boolean).join(' ');
  const draw = (v) => {
    const units = [[v.days, 'días'], [v.hours, 'h'], [v.minutes, 'm']];
    if (showSeconds) units.push([v.seconds, 's']);
    el.innerHTML = `<span>${text}</span>` + units.map(([n, u]) => `<span class="lowi-counter-label__part"><span>${pad(n)}</span><span class="lowi-counter-label__unit">${u}</span></span>`).join('');
  };
  if (end) {
    const endTime = new Date(end).getTime();
    const tick = () => {
      draw(parts(endTime - Date.now()));
      if (!el.isConnected && el.dataset.started) return clearInterval(timer);
      el.dataset.started = '1';
    };
    const timer = setInterval(tick, showSeconds ? 1000 : 30000);
    tick();
  } else {
    draw({ days, hours, minutes, seconds });
  }
  return el;
}
