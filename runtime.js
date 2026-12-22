// Small data layer for the dashboard: sample rows, form entries (kept in this browser only),
// calculated values, and redraws. To use a real database, replace load() and claude.use('db').
(() => {
  const KEY = 'practice-ready-entries';
  const params = {specialty: '', rows: 'both'}, values = {}, calcs = {}, draws = {}, listeners = [];
  const parse = (csv) => {
    const [head, ...lines] = csv.trim().split(/\r?\n/).map((l) => l.split(','));
    return lines.map((l) => Object.fromEntries(head.map((k, i) => [k, l[i] === '' ? null : l[i]])));
  };
  values.residents = parse(window.SAMPLE_CSV);
  values.outreach = parse(window.SAMPLE_OUTREACH_CSV);
  values.measures = parse(window.SAMPLE_MEASURES_CSV);
  values.states = parse(window.SAMPLE_STATES_CSV);
  values.counties = parse(window.SAMPLE_COUNTIES_CSV);
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = (all) => localStorage.setItem(KEY, JSON.stringify(all)); // throws if storage is blocked
  const visible = (el) => !el.closest('[hidden]');
  function draw() {
    for (const [name, fn] of Object.entries(draws)) document.querySelectorAll(`[data-draw="${name}"]`).forEach((el) => { if (visible(el)) fn(el); });
  }
  function run() {
    values.entries = Object.values(load());
    for (const [id, c] of Object.entries(calcs)) values[id] = c.fn(...c.inputs.map((i) => values[i])); // declared in dependency order
    listeners.forEach((fn) => fn());
    draw();
  }
  window.dash = {
    colors: ['var(--series-1)', 'var(--series-2)'],
    params: () => params,
    setParams: (p) => { Object.assign(params, p); run(); },
    setLink: (name) => history.replaceState(null, '', '#' + name),
    calc: (id, c) => { calcs[id] = c; },
    draw: (name, fn) => { draws[name] = fn; },
    onData: (fn) => listeners.push(fn),
    data: (id) => ({status: 'ok', data: values[id] || []}),
  };
  window.claude = {use: async () => ({doc: (path) => {
    const id = path.split('/').pop();
    return {
      set: async (row) => { const all = load(); all[id] = row; save(all); run(); },
      delete: async () => { const all = load(); delete all[id]; save(all); run(); },
    };
  }})};
  window.addEventListener('DOMContentLoaded', () => {
    run();
    new MutationObserver(draw).observe(document.querySelector('.pr'), {subtree: true, attributes: true, attributeFilter: ['hidden']});
  });
})();
