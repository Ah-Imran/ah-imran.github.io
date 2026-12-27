/* Upwit concept dashboard. Data and behaviour first, then a small renderer that fills the <template> in index.html using React. */
(() => {
const h = React.createElement;
const view = document.getElementById('view').content;
const get = (v, p) => p.trim().split('.').reduce((a, k) => a == null ? a : a[k], v);
const fill = (s, v) => { const m = s.match(/^{{([^}]+)}}$/); return m ? get(v, m[1]) : s.replace(/{{([^}]+)}}/g, (_, p) => get(v, p) ?? ''); };
const css = (s) => Object.fromEntries(s.split(';').filter((q) => q.trim()).map((q) => { const i = q.indexOf(':'); return [q.slice(0, i).trim().replace(/-(.)/g, (_, c) => c.toUpperCase()), q.slice(i + 1).trim()]; }));
const NAMES = { onclick: 'onClick', onchange: 'onChange', onkeydown: 'onKeyDown', class: 'className' };
const kids = (n, v) => [...n.childNodes].map((c, i) => node(c, v, i));
const node = (n, v, key) => {
  if (n.nodeType === 3) return fill(n.data, v);
  if (n.nodeType !== 1) return null;
  const tag = n.localName.replace(/^x-/, '');
  if (tag === 'sc-if') return get(v, n.getAttribute('value').slice(2, -2)) ? h(React.Fragment, { key }, ...kids(n, v)) : null;
  if (tag === 'sc-for') return h(React.Fragment, { key }, (get(v, n.getAttribute('list').slice(2, -2)) || []).map((it, i) => h(React.Fragment, { key: i }, ...kids(n, { ...v, [n.getAttribute('as')]: it }))));
  const props = { key };
  for (const a of n.attributes) {
    let val = fill(a.value, v), name = NAMES[a.name] || a.name;
    if (name.includes('-') && !/^(aria|data)-/.test(name)) name = name.replace(/-(.)/g, (_, c) => c.toUpperCase());
    if (name === 'style' && typeof val === 'string') val = css(val);
    props[name] = val;
  }
  return h(tag, props, ...kids(n, v));
};
class DCLogic extends React.Component {
  render() { const v = this.renderVals(); return h(React.Fragment, null, ...[...view.children].map((e, i) => node(e, v, i))); }
}

const COURSES = [
  { id: 'data', t: 'Data storytelling', by: 'Oliver Grant', n: 14, of: 20, end: '5 Feb', task: 'lesson', d: 'M4 20h16M7 16l4-5 3 3 5-8' },
  { id: 'ixd', t: 'Interaction design', by: 'Sophie Bennett', n: 9, of: 25, end: '19 Mar', task: 'ixd', d: 'M5 4l14 6-6 2.500L10.500 19z' },
  { id: 'stat', t: 'Statistics basics', by: 'James Porter', n: 5, of: 20, end: '12 Mar', task: 'stat', d: 'M3 19c6 0 5-13 9-13s3 13 9 13M12 19v-9' },
  { id: 'write', t: 'Writing for screens', by: 'Grace Turner', n: 11, of: 12, end: '16 Jan', task: 'final', d: 'M4 20l1-4L16 5l3 3L8 19zM13 20h7' },
  { id: 'a11y', t: 'Accessible web design', by: 'Daniel Ward', n: 0, of: 18, end: '', task: 'a11y', d: 'M12 6.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM5 9l7 1.500L19 9M12 10.500V14l-3 6M12 14l3 6' },
  { id: 'sheet', t: 'Spreadsheet modelling', by: 'Lucy Palmer', n: 16, of: 16, on: '18 Sep', score: '91%', d: 'M4 5h16v14H4zM4 10h16M10 5v14' },
  { id: 'talk', t: 'User interviews', by: 'Henry Cole', n: 10, of: 10, on: '30 Oct', score: '88%', d: 'M4 5h16v11h-8l-5 4v-4H4z' },
  { id: 'hue', t: 'Colour and contrast', by: 'Sophie Bennett', n: 8, of: 8, on: '11 Dec', score: '96%', d: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 4v16' }
];
const TASKS = {
  crit: { t: 'Finish your chart critique', why: 'Due tomorrow at 17:00', m: 15 },
  lesson: { t: 'Annotating a line chart', why: 'Next lesson in Data storytelling', m: 20, c: 'data' },
  review: { t: 'Review sampling', why: 'You missed 3 questions on this last week', m: 10 },
  final: { t: 'Cutting a screen by half', why: 'Last lesson in Writing for screens', m: 15, c: 'write' },
  ixd: { t: 'Designing empty states', why: 'Next lesson in Interaction design', m: 25, c: 'ixd' },
  stat: { t: 'Why samples mislead', why: 'Next lesson in Statistics basics', m: 20, c: 'stat' },
  a11y: { t: 'What a screen reader hears', why: 'First lesson in Accessible web design', m: 15, c: 'a11y' }
};
const SETS = { 15: ['crit'], 30: ['crit', 'final'], 45: ['crit', 'lesson', 'review'], 60: ['crit', 'lesson', 'review', 'final'] };
const DUES = [
  { id: 'crit', n: 15, d: 'Fri', t: 'Chart critique', when: 'Tomorrow, 17:00', c: 'Data storytelling', short: 'Critique' },
  { id: 'quiz', n: 18, d: 'Mon', t: 'Sampling quiz', when: 'In 4 days, 23:59', c: 'Statistics basics', short: 'Quiz' },
  { id: 'copy', n: 20, d: 'Wed', t: 'Rewrite project', when: 'In 6 days, 12:00', c: 'Writing for screens', short: 'Project' },
  { id: 'peer', n: 26, d: 'Tue', t: 'Peer review', when: 'In 12 days, 18:00', c: 'Interaction design', short: 'Review' },
  { id: 'clean', n: 29, d: 'Fri', t: 'Data worksheet', when: 'In 15 days, 17:00', c: 'Data storytelling', short: 'Worksheet' }
];
const NAV = [['home', 'Home', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'], ['courses', 'Courses', 'M5 4h11a3 3 0 0 1 3 3v13H7a2 2 0 0 1-2-2zM9 4v16'], ['cal', 'Calendar', 'M4 6h16v14H4zM4 11h16M8 3v4M16 3v4'], ['progress', 'Progress', 'M4 20h16M7 16v-3M12 16V6M17 16v-6'], ['awards', 'Awards', 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13.500L8 21l4-2 4 2-1-7.500']];
const WEEKS = [['23 Nov', 210], ['30 Nov', 265], ['7 Dec', 240], ['14 Dec', 310], ['21 Dec', 95], ['28 Dec', 150], ['4 Jan', 325], ['11 Jan', 185]];
const MONTHS = [['Aug', 'August', 840], ['Sep', 'September', 1020], ['Oct', 'October', 1260], ['Nov', 'November', 1140], ['Dec', 'December', 960], ['Jan', 'January so far', 570]];
const DOW = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const PLANNED = { 15: 40, 16: 30 };
const N = '\u00a0';
const fmt = (m) => { const h = Math.floor(m / 60), r = m % 60; return (h ? h + N + 'h' : '') + (h && r ? ' ' : '') + (r || !h ? r + N + 'min' : ''); };

class Component extends DCLogic {
  state = { view: null, dark: null, time: 45, done: {}, added: {}, run: false, tab: 'all', range: 'w', table: false, day: null, q: '', find: false, bell: false, seen: false, toast: '', back: null };
  root = (el) => { this.el = el; };
  focus = (el) => { if (el && el !== this.input) el.focus({ preventScroll: true }); this.input = el; };
  componentWillUnmount() { clearTimeout(this.timer); }
  toTop() { const el = this.el; if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); }
  go(view) { this.setState({ view, find: false, bell: false, q: '' }); this.toTop(); }
  say(toast, back) { clearTimeout(this.timer); this.setState({ toast, back }); this.timer = setTimeout(() => this.setState({ toast: '', back: null }), 7000); }

  renderVals() {
    const S = this.state, P = this.props;
    const view = S.view ?? P.startView ?? 'home', dark = S.dark ?? (P.theme === 'dark');
    const extra = Object.keys(TASKS).reduce((a, k) => a + (S.done[k] ? TASKS[k].m : 0), 0);
    const lessons = Object.keys(TASKS).filter((k) => S.done[k] && TASKS[k].c).length;
    const mark = (id, name) => { const ok = !S.done[id], back = { done: S.done }; this.setState({ done: { ...S.done, [id]: ok }, run: false }); this.say(ok ? 'Marked as done' : 'Back on your list', back); };

    const all = COURSES.map((c) => {
      const n = c.n + (c.task && S.done[c.task] ? 1 : 0), over = n >= c.of, inPlan = SETS[S.time].includes(c.task) || !!S.added[c.task], left = c.of - n;
      return { ...c, n, over, open: !over, pct: Math.round(n / c.of * 100), fill: { width: n / c.of * 100 + '%' }, count: `${n} of ${c.of} lessons`,
        left: left === 0 ? 'All lessons done' : `${left} ${left === 1 ? 'lesson' : 'lessons'} left`, eta: over ? `Finished ${c.on || 'today'}` : n ? `On track for ${c.end}` : 'Not started', score: c.score || '94%',
        cta: inPlan ? 'In today’s plan' : 'Add to today', btn: inPlan ? 'btn on' : 'btn line', aria: `${inPlan ? 'In today’s plan' : 'Add to today'}: ${c.t}`,
        add: () => { if (inPlan) return this.go('home'); this.setState({ added: { ...S.added, [c.task]: true } }); this.say(`${c.t} added to today`, { added: S.added }); } };
    });
    const active = all.filter((c) => c.task && c.id !== 'a11y');
    const groups = { all, active: all.filter((c) => c.open && c.n), later: all.filter((c) => !c.n), over: all.filter((c) => c.over) };

    const ids = [...SETS[S.time], ...Object.keys(S.added).filter((k) => S.added[k] && !SETS[S.time].includes(k))];
    const first = ids.find((k) => !S.done[k]), openIds = ids.filter((k) => !S.done[k]), total = ids.reduce((a, k) => a + TASKS[k].m, 0);
    const plan = ids.map((k) => { const x = TASKS[k], ok = !!S.done[k]; return { ...x, ok, m: ok ? 'Done' : x.m + N + 'min', cls: 'task' + (ok ? ' ok' : ''), first: k === first, rest: k !== first, aria: `${ok ? 'Reopen' : 'Mark as done'}: ${x.t}`, flip: () => mark(k, x.t), cta: S.run ? 'Mark as done' : `Start, ${x.m}${N}min`, main: S.run ? () => mark(k, x.t) : () => this.setState({ run: true }) }; });
    const words = ['', 'Do this one.', 'Do these two.', 'Do these three.', 'Do these four.'];

    const mins = 185 + extra;
    const week = [['M', 'Monday', 50], ['T', 'Tuesday', 72], ['W', 'Wednesday', 38], ['T', 'Today', 25 + extra], ['F', 'Friday', 40], ['S', 'Saturday', 30], ['S', 'Sunday', 0]].map(([d, long, m], i) => ({ d, cls: i === 3 ? 'now' : i > 3 ? 'plan' : '', h: { height: Math.min(100, m / 80 * 100) + '%' }, aria: `${long}: ${m ? fmt(m) : 'nothing'}${i > 3 ? ' planned' : ''}` }));

    const dues = DUES.map((u) => { const ok = !!S.done[u.id]; return { ...u, ok, when: ok ? 'Done' : u.when, long: `${u.c}, ${ok ? 'done' : u.when.charAt(0).toLowerCase() + u.when.slice(1)}`, cls: 'due' + (ok ? ' ok' : ''), dt: 'dt' + (u.id === 'crit' && !ok ? ' hot' : ''), aria: `${ok ? 'Reopen' : 'Mark as done'}: ${u.t}`, flip: () => mark(u.id, u.t) }; });
    const days = Array.from({ length: 35 }, (_, i) => {
      const j = i - 3, out = j < 1, n = out ? 31 + j : j, due = !out && dues.find((u) => u.n === n), sess = !out && PLANNED[n];
      const bits = [out ? `${n} December` : `${n} January`, !out && n >= 3 && n <= 14 ? 'studied' : '', sess ? `${sess} minutes planned` : '', due ? `${due.t} due` : ''].filter(Boolean);
      return { n, cls: 'day' + (out ? ' out' : '') + (!out && n === 14 ? ' now' : ''), did: !out && n >= 3 && n <= 14, chip: due ? due.short : sess ? sess + N + 'min' : '', ck: 'chip' + (due ? ' d' : ''), on: !out && S.day === n, aria: bits.join(', '), go: () => this.setState({ day: out || S.day === n ? null : n }) };
    });
    const picked = S.day != null, sess = PLANNED[S.day], list = picked ? dues.filter((u) => u.n === S.day) : dues;

    const w = S.range === 'w';
    const raw = w ? WEEKS.map(([x, m], i) => [x, i === 7 ? 'This week so far' : 'Week of ' + x, m + (i === 7 ? extra : 0)]) : MONTHS.map(([x, l, m], i) => [x, l, m + (i === 5 ? extra : 0)]);
    const max = w ? 360 : 1440, top = Math.max(...raw.map((r) => r[2])), sum = raw.reduce((a, r) => a + r[2], 0);
    const cols = raw.map(([x, long, m], i) => { const h = Math.min(100, m / max * 100) + '%'; return { x, long, v: fmt(m), aria: `${long}: ${fmt(m)}`, h: { height: h }, at: { bottom: h }, lab: m === top || i === raw.length - 1 ? fmt(m) : '' }; });

    const flame = 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-4 1-8z', book = 'M5 5h6a1 1 0 0 1 1 1 1 1 0 0 1 1-1h6v13h-6a1 1 0 0 0-1 1 1 1 0 0 0-1-1H5zM12 6v13', flag = 'M7 21V4h10l-2 4 2 4H7';
    const got = (t, s, d, bg, ink) => ({ t, s, d, bg, tr: bg, arc: 'transparent', dash: '0 183', ink });
    const way = (t, s, d, p) => ({ t, s, d, bg: 'transparent', tr: 'var(--mint)', arc: 'var(--green)', dash: `${(p * 182.2).toFixed(1)} 183`, ink: 'var(--mut)' });
    const awards = [
      got('10-day streak', 'Earned 12 January', flame, '#ff9a62', '#14201c'), got('Perfect quiz', 'Earned 11 December', 'M5 12.500l4.500 4.500L19 7.500', '#0a7753', '#ffffff'), got('50 lessons', 'Earned 9 December', book, '#b5e3cf', '#0a3b2f'), got('First course', 'Earned 18 September', flag, '#0f4636', '#ffffff'),
      way('14-day streak', '12 of 14 days', flame, 12 / 14), way('100 lessons', `${73 + lessons} of 100 lessons`, book, (73 + lessons) / 100), way('Five courses', `${groups.over.length} of 5 courses`, flag, groups.over.length / 5), way('Good neighbour', '2 of 5 peer reviews', 'M4 5h16v11h-8l-5 4v-4H4zM8 10h8', 2 / 5)
    ];

    const q = S.q.trim().toLowerCase();
    const hits = q ? [...all.filter((c) => (c.t + c.by).toLowerCase().includes(q)).map((c) => ({ t: c.t, s: c.count, go: () => { this.setState({ tab: c.over ? 'over' : c.n ? 'active' : 'later' }); this.go('courses'); } })), ...dues.filter((u) => (u.t + u.c).toLowerCase().includes(q)).map((u) => ({ t: u.t, s: u.when, go: () => { this.setState({ day: u.n }); this.go('cal'); } }))].slice(0, 5) : [];
    const openDues = dues.filter((u) => !u.ok).length;
    const heads = {
      home: ['Good morning, Emma', mins >= 300 ? 'You’ve reached this week’s five-hour goal.' : 'You’re on pace for five hours this week.'],
      courses: ['Courses', `${groups.active.length} in progress, ${groups.over.length} finished.`],
      cal: ['January 2027', `${openDues} ${openDues === 1 ? 'deadline' : 'deadlines'} left this month.`],
      progress: ['Progress', 'Interaction design has the most room to grow.'],
      awards: ['Awards', 'Four earned. The 14-day streak is next.']
    }[view];

    return {
      root: this.root, focus: this.focus, theme: dark ? 'dark' : 'light', h1: heads[0], lede: heads[1],
      nav: NAV.map(([id, t, d]) => ({ t, d, cur: id === view ? 'page' : undefined, go: () => this.go(id) })),
      is: { home: view === 'home', courses: view === 'courses', cal: view === 'cal', progress: view === 'progress', awards: view === 'awards' },
      flip: () => this.setState({ dark: !dark }), flipT: dark ? 'Use light theme' : 'Use dark theme',
      flipD: dark ? 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5' : 'M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z',
      find: S.find, openFind: () => this.setState({ find: !S.find, bell: false, q: '' }), q: S.q, onQ: (e) => this.setState({ q: e.target.value }), onKey: (e) => { if (e.key === 'Escape') this.setState({ find: false, q: '' }); }, hits, noHits: !!q && !hits.length,
      bell: S.bell, unread: !S.seen, openBell: () => this.setState({ bell: !S.bell, seen: true, find: false }),
      planT: first ? openIds.length === ids.length ? `Got ${S.time} minutes? ${words[ids.length] || 'Here’s your plan.'}` : `${ids.length - openIds.length} done, ${openIds.length} to go.` : 'That’s today done, Emma.',
      planS: first ? (total > S.time ? `Your plan now takes ${total} minutes.` : 'Picked from your deadlines, quiz results and course order.') : 'Pick more time if you’d like to keep going.',
      budgets: [15, 30, 45, 60].map((m) => ({ t: m + N + 'min', on: S.time === m, go: () => this.setState({ time: m, run: false }) })), plan,
      active, toCourses: () => this.go('courses'), toAwards: () => this.go('awards'), toCal: () => this.go('cal'),
      studied: fmt(mins), week, three: dues.slice(0, 3),
      tabs: [['all', 'All'], ['active', 'In progress'], ['later', 'Not started'], ['over', 'Finished']].map(([id, t]) => ({ t, on: S.tab === id, go: () => this.setState({ tab: id }) })), shown: groups[S.tab],
      days, picked, clearDay: () => this.setState({ day: null }), list,
      dayT: picked ? `${DOW[(S.day + 3) % 7]} ${S.day}` : 'Deadlines', dayS: picked ? (sess ? `${sess} minutes of study planned.` : list.length ? '' : S.day === 14 ? `${fmt(25 + extra)} studied so far.` : S.day >= 3 && S.day < 14 ? 'You studied on this day.' : 'Nothing due.') : '',
      ranges: [['w', '8 weeks'], ['m', '6 months']].map(([id, t]) => ({ t, on: S.range === id, go: () => this.setState({ range: id }) })), weekly: w,
      kpis: [{ t: 'Time studied', v: fmt(sum), s: w ? 'Up 3 h 10 min' : 'About 16 h a month' }, { t: 'Lessons finished', v: (w ? 34 : 73) + lessons, s: w ? 'Up 9' : 'Of 129 in total' }, { t: 'Quiz average', v: w ? '86%' : '84%', s: w ? 'Up 3 points' : 'Across 14 quizzes' }, w ? { t: 'Weeks on goal', v: raw.filter((r) => r[2] >= 300).length + ' of 8', s: 'Goal is 5 h a week' } : { t: 'Courses finished', v: groups.over.length, s: 'Of 8 courses' }],
      cols, yt: (w ? [0, 2, 4, 6] : [0, 8, 16, 24]).map((h) => ({ t: h + ' h', at: { bottom: h * 6000 / max + '%' } })), chart: !S.table, table: S.table, flipTable: () => this.setState({ table: !S.table }), tableT: S.table ? 'Show as chart' : 'Show as table',
      skills: [['Interaction design', 48, 80], ['Statistics', 35, 60], ['Data visualisation', 72, 80], ['Research', 66, 70], ['Interface writing', 84, 75]].map(([t, v, need]) => ({ t, s: v >= need ? `${v}, level met` : `${v} of ${need}`, fill: { width: v + '%' }, at: { left: need + '%' } })),
      awards, toast: S.toast, undo: () => { clearTimeout(this.timer); this.setState({ ...(S.back || {}), toast: '', back: null }); }
    };
  }
}

ReactDOM.createRoot(document.getElementById('app')).render(h(Component));
})();
