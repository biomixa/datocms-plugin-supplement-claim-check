import { check } from './check.js';

const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids); return n; };

export function paint(root, text) {
  const r = check(text);
  root.replaceChildren();
  if (r.empty) return;
  const n = r.found.length;
  root.append(el('p', n ? 'sum warn' : 'sum', n ? `${n} ${n === 1 ? 'phrase' : 'phrases'} to review` : 'No flagged wording'));
  if (n) {
    root.append(el('ul', '', ...r.found.slice(0, 12).map((f) => el('li', '', el('div', 'q', f.before, el('mark', '', f.word), f.after), el('div', 'why', f.why)))));
    if (n > 12) root.append(el('p', 'why', `and ${n - 12} more`));
  }
  root.append(el('p', r.disclaimer ? 'disc' : 'disc warn', r.disclaimer ? 'FDA disclaimer found in this field' : 'No FDA disclaimer in this field. Fine if your template prints it.'));
}
