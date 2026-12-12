'use strict';
/* Schema-light editor. Field definitions describe how to edit each JSON file; every file also has a Raw JSON view,
   so any field (including ones not listed here) can be edited. Real validation: `npm run validate` in the repo. */

const T = (key, label, extra = {}) => ({ key, label, type: 'text', ...extra });
const A = (key, label, extra = {}) => ({ key, label, type: 'textarea', ...extra });
const L = (key, label, extra = {}) => ({ key, label, type: 'list', hint: 'one per line', ...extra });
const B = (key, label, extra = {}) => ({ key, label, type: 'bool', ...extra });
const J = (key, label, extra = {}) => ({ key, label, type: 'json', hint: 'JSON', ...extra });
const S = (key, label, options, extra = {}) => ({ key, label, type: 'select', options, ...extra });

const FILES = {
  profile: { kind: 'object', fields: [
    T('name', 'Name'), T('headline', 'Headline'), T('heroHeadline', 'Hero headline'), A('heroText', 'Hero text'), L('roles', 'Animated roles'),
    T('photo', 'Photo path', { hint: 'e.g. images/profile/me.jpg (inside public/)' }), T('photoAlt', 'Photo alt text'),
    L('about.paragraphs', 'About paragraphs'), J('about.focusAreas', 'Focus areas'), L('about.interests', 'Interests'),
    L('about.careerObjectives', 'Career objectives'), L('about.currentWork', 'Current work'),
    T('contact.email', 'Email'), T('contact.phone', 'Phone', { hint: 'only shown if settings.contact.showPhone is true' }), T('contact.location', 'General location'),
    T('social.github', 'GitHub URL'), T('social.linkedin', 'LinkedIn URL') ] },
  experience: { kind: 'array', title: (x) => `${x.role || ''} — ${x.organization || ''}`, blank: () => ({ id: 'new-experience', organization: '', role: '', start: '' }), fields: [
    T('id', 'ID'), T('organization', 'Organisation'), T('role', 'Role'), T('start', 'Start'), T('end', 'End'), B('current', 'Current role'), T('location', 'Location'), T('type', 'Type'),
    T('logo', 'Logo path'), T('summary', 'Summary'), L('responsibilities', 'Responsibilities'), L('technologies', 'Technologies'), L('achievements', 'Achievements'),
    A('details', 'Expanded details'), J('certificate', 'Certificate {label,file,url}'), J('photos', 'Photos [{src,alt,caption}]'), T('linkedin', 'LinkedIn reference URL') ] },
  projects: { kind: 'array', title: (x) => `${x.state === 'draft' ? '[draft] ' : ''}${x.title || ''}`, blank: () => ({ id: 'new-project', slug: 'new-project', state: 'draft', title: 'New project', shortDescription: '' }), fields: [
    T('id', 'ID'), T('slug', 'URL slug', { hint: 'lowercase-with-hyphens; this is the shareable URL' }), S('state', 'Visibility', ['draft', 'published'], { hint: 'drafts are never shown publicly' }),
    T('title', 'Title'), A('shortDescription', 'Card description'), L('categories', 'Category ids', { hint: 'ids from settings.projectCategories' }), L('tags', 'Tags'),
    S('status', 'Status', ['', 'completed', 'in-progress', 'prototype', 'research', 'planned']), B('featured', 'Featured'), T('dateAdded', 'Date added', { hint: 'YYYY-MM-DD' }), T('thumbnail', 'Thumbnail path'),
    A('overview', 'Overview'), A('problemStatement', 'Problem statement'), L('objectives', 'Objectives'), J('timeline', 'Timeline [{label,description}]'), A('role', 'My role'),
    L('technologies', 'Technologies'), L('hardware', 'Hardware'), L('software', 'Software'), A('workingPrinciple', 'Working principle'), A('architecture', 'Architecture'),
    J('blockDiagram', 'Block diagram {src,alt,caption}'), J('circuitDiagram', 'Circuit diagram'), J('flowchart', 'Flowchart'), L('algorithm', 'Algorithm steps'),
    J('cad', 'CAD images'), J('pcb', 'PCB images'), J('photos', 'Photos'), J('videos', 'Videos [{type:"mp4"|"youtube",src,title}]'),
    A('testing', 'Testing methodology'), L('results', 'Results'), L('challenges', 'Challenges'), L('solutions', 'Solutions'), L('applications', 'Applications'), L('futureScope', 'Future scope'),
    T('githubUrl', 'GitHub repository URL'), T('report', 'Report PDF path'), L('certificates', 'Related certificate ids'), J('model', '3D model {src,format:"glb"}') ] },
  skills: { kind: 'array', title: (x) => x.name, blank: () => ({ id: 'new-category', name: 'New category', skills: [] }), fields: [T('id', 'ID'), T('name', 'Category name'), T('icon', 'Icon name', { hint: 'Cpu, Code2, Cable, Wrench, Wifi, CircuitBoard, Bot, Plane, …' }), J('skills', 'Skills [{name, level?, note?}]', { hint: 'level only if you want a label shown' })] },
  education: { kind: 'array', title: (x) => x.institution, blank: () => ({ id: 'new-education', institution: '', qualification: '', start: '' }), fields: [
    T('id', 'ID'), T('institution', 'Institution'), T('qualification', 'Qualification'), T('start', 'Start'), T('end', 'End'), T('status', 'Status note'), T('location', 'Location'),
    T('logo', 'Logo path'), T('gradeLabel', 'Grade label'), T('gradeValue', 'Grade value'), T('note', 'Note'), T('documentUrl', 'Document link') ] },
  achievements: { kind: 'array', title: (x) => x.title, blank: () => ({ id: 'new-achievement', title: '' }), fields: [
    T('id', 'ID'), T('title', 'Title'), T('organization', 'Organisation'), T('date', 'Date'), A('description', 'Description'), T('icon', 'Icon name'),
    T('certificateImage', 'Certificate image path'), J('photos', 'Event photos'), T('verificationUrl', 'Verification URL'), T('linkedin', 'LinkedIn URL') ] },
  certificates: { kind: 'array', title: (x) => x.name, blank: () => ({ id: 'new-certificate', name: '', issuer: '', placeholder: true }), fields: [
    T('id', 'ID'), T('name', 'Certificate name'), T('issuer', 'Issuer'), T('issueDate', 'Issue date'), T('credentialId', 'Credential ID'), T('category', 'Category id'),
    T('image', 'Image path'), T('pdf', 'PDF path'), T('verificationUrl', 'Verification URL'), B('placeholder', 'Still a placeholder (no real file yet)') ] },
  gallery: { kind: 'array', title: (x) => x.caption || x.id, blank: () => ({ id: 'new-media', type: 'image', category: 'robotics', src: '' }), fields: [
    T('id', 'ID'), S('type', 'Type', ['image', 'video']), T('category', 'Category id'), T('src', 'File path or YouTube id'), T('thumb', 'Thumbnail path'), S('videoType', 'Video type', ['', 'mp4', 'youtube']),
    T('alt', 'Alt text'), T('caption', 'Caption') ] },
  settings: { kind: 'object', fields: [
    T('site.title', 'Site title'), T('site.url', 'Site URL'), A('site.description', 'Site description'), T('site.ogImage', 'Social preview image'),
    T('github.username', 'GitHub username'), T('github.repository', 'Repository name'), S('theme.default', 'Default theme', ['dark', 'light']),
    B('resume.enabled', 'Show résumé'), B('resume.isPlaceholder', 'Résumé is still a placeholder'), B('resume.showPreview', 'Show PDF preview'),
    B('contact.showEmail', 'Show email'), B('contact.showPhone', 'Show phone'), B('contact.showLocation', 'Show location'),
    S('contact.form.mode', 'Contact form mode', ['mailto', 'external']), T('contact.form.externalAction', 'External form URL (only for "external")'),
    J('sections', 'Section visibility {about:true,…}'), J('projectCategories', 'Project categories [{id,label}]'), J('projectStatuses', 'Status labels'),
    J('gallery.categories', 'Gallery categories'), J('certificateCategories', 'Certificate categories') ] },
};

const state = { data: {}, current: 'profile', index: 0, raw: false };
const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); kids.flat().forEach((k) => e.append(k)); return e; };
const status = (t, cls = '') => { const s = $('#status'); s.textContent = t; s.className = 'msg ' + cls; };

const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);
function setPath(o, p, v) {
  const ks = p.split('.'); let t = o;
  ks.slice(0, -1).forEach((k) => { if (typeof t[k] !== 'object' || t[k] === null) t[k] = {}; t = t[k]; });
  if (v === undefined) delete t[ks[ks.length - 1]]; else t[ks[ks.length - 1]] = v;
}

function renderTabs() {
  const nav = $('#tabs'); nav.replaceChildren();
  Object.keys(FILES).forEach((n) => nav.append(el('button', { textContent: n + '.json', role: 'tab', ariaSelected: String(n === state.current), onclick: () => { state.current = n; state.index = 0; state.raw = false; render(); } })));
}

function currentTarget() {
  const def = FILES[state.current], d = state.data[state.current];
  return def.kind === 'array' ? d[state.index] : d;
}

function renderSide() {
  const side = $('#side'); side.replaceChildren();
  const def = FILES[state.current], d = state.data[state.current];
  if (def.kind !== 'array') { side.append(el('p', { className: 'msg', textContent: `${state.current}.json` })); }
  else {
    const ul = el('ul');
    d.forEach((x, i) => ul.append(el('li', {}, el('button', { textContent: def.title(x) || '(untitled)', ariaCurrent: String(i === state.index), onclick: () => { state.index = i; render(); } }))));
    side.append(ul,
      el('div', { className: 'row' },
        el('button', { textContent: 'Add', onclick: () => { d.push(def.blank()); state.index = d.length - 1; render(); } }),
        el('button', { textContent: 'Duplicate', onclick: () => { if (!d[state.index]) return; const c = structuredClone(d[state.index]); if (c.id) c.id += '-copy'; if (c.slug) c.slug += '-copy'; d.splice(state.index + 1, 0, c); state.index++; render(); } }),
        el('button', { className: 'danger', textContent: 'Delete', onclick: () => { if (!d[state.index] || !confirm('Delete this entry?')) return; d.splice(state.index, 1); state.index = Math.max(0, state.index - 1); render(); } }),
        el('button', { textContent: '↑', ariaLabel: 'Move up', onclick: () => { const i = state.index; if (i > 0) { [d[i - 1], d[i]] = [d[i], d[i - 1]]; state.index--; render(); } } }),
        el('button', { textContent: '↓', ariaLabel: 'Move down', onclick: () => { const i = state.index; if (i < d.length - 1) { [d[i + 1], d[i]] = [d[i], d[i + 1]]; state.index++; render(); } } })));
  }
  side.append(el('p', {}, el('button', { textContent: state.raw ? 'Back to form' : 'Raw JSON view', onclick: () => { state.raw = !state.raw; render(); } })));
}

function fieldInput(f, target) {
  const v = getPath(target, f.key); const id = 'f-' + f.key.replace(/\./g, '-');
  const lab = el('label', { htmlFor: id, textContent: f.label }, f.hint ? el('small', { textContent: f.hint }) : '');
  let input;
  if (f.type === 'bool') { input = el('input', { id, type: 'checkbox', checked: !!v, onchange: (e) => { setPath(target, f.key, e.target.checked); } }); lab.style.display = 'inline-block'; return el('div', {}, input, ' ', lab); }
  if (f.type === 'select') {
    input = el('select', { id, onchange: (e) => setPath(target, f.key, e.target.value === '' ? undefined : e.target.value) }, f.options.map((o) => el('option', { value: o, textContent: o || '(none)', selected: (v ?? '') === o })));
  } else if (f.type === 'list') {
    input = el('textarea', { id, value: Array.isArray(v) ? v.join('\n') : '', oninput: (e) => setPath(target, f.key, e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)) });
  } else if (f.type === 'json') {
    input = el('textarea', { id, value: v === undefined ? '' : JSON.stringify(v, null, 2), rows: 5, oninput: (e) => {
      const t = e.target.value.trim();
      if (!t) { e.target.classList.remove('invalid'); setPath(target, f.key, undefined); return; }
      try { setPath(target, f.key, JSON.parse(t)); e.target.classList.remove('invalid'); } catch { e.target.classList.add('invalid'); } } });
  } else if (f.type === 'textarea') {
    input = el('textarea', { id, value: v ?? '', oninput: (e) => setPath(target, f.key, e.target.value || undefined) });
  } else {
    input = el('input', { id, type: 'text', value: v ?? '', oninput: (e) => setPath(target, f.key, e.target.value === '' ? undefined : e.target.value) });
  }
  return el('div', {}, lab, input);
}

function problems(name, data) {
  const out = [];
  if (name === 'projects') {
    const slugs = new Set();
    data.forEach((p) => { if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug || '')) out.push(`"${p.title}": slug must be lowercase-with-hyphens`); if (slugs.has(p.slug)) out.push(`duplicate slug ${p.slug}`); slugs.add(p.slug); if (!p.title) out.push('a project has no title'); });
  }
  return out;
}

function renderForm() {
  const form = $('#form'); form.replaceChildren();
  const def = FILES[state.current], data = state.data[state.current];
  if (state.raw) {
    const ta = el('textarea', { rows: 28, value: JSON.stringify(data, null, 2), oninput: (e) => { try { state.data[state.current] = JSON.parse(e.target.value); e.target.classList.remove('invalid'); } catch { e.target.classList.add('invalid'); } } });
    ta.style.minHeight = '60vh'; form.append(el('p', { className: 'msg', textContent: 'Edit the whole file as JSON. Invalid JSON is not applied.' }), ta); return;
  }
  const target = currentTarget();
  if (!target) { form.append(el('p', { className: 'msg', textContent: 'No entries yet. Use Add.' })); return; }
  def.fields.forEach((f) => form.append(fieldInput(f, target)));
  const pr = problems(state.current, data);
  if (pr.length) form.prepend(el('p', { className: 'bad', textContent: 'Check: ' + pr.join('; ') }));
  form.append(el('details', {}, el('summary', { textContent: 'Preview this entry as JSON' }), el('pre', { textContent: JSON.stringify(target, null, 2) })));
}

function render() { renderTabs(); renderSide(); renderForm(); }

function download(name, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2) + '\n'], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: name + '.json' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

$('#export-one').onclick = () => { download(state.current, state.data[state.current]); status(`Downloaded ${state.current}.json — copy it into src/data/`, 'ok'); };
$('#export-all').onclick = () => { Object.keys(FILES).forEach((n, i) => setTimeout(() => download(n, state.data[n]), i * 250)); status('Downloading all files…', 'ok'); };
$('#import').onchange = async (e) => {
  let n = 0;
  for (const f of e.target.files) {
    const name = f.name.replace(/\.json$/, '');
    if (!FILES[name]) { status(`Skipped ${f.name}: not a known content file`, 'bad'); continue; }
    try { state.data[name] = JSON.parse(await f.text()); n++; } catch (err) { status(`${f.name} is not valid JSON: ${err.message}`, 'bad'); return; }
  }
  state.index = 0; render(); status(`Imported ${n} file(s)`, 'ok');
};

(async function init() {
  for (const [n, def] of Object.entries(FILES)) state.data[n] = def.kind === 'array' ? [] : {};
  let loaded = 0;
  for (const n of Object.keys(FILES)) {
    try { const r = await fetch(`data/${n}.json`); if (r.ok) { state.data[n] = await r.json(); loaded++; } } catch { /* opened from file:// — use Import */ }
  }
  render();
  status(loaded ? `Loaded ${loaded} files from src/data` : 'Use “Import JSON file(s)” to load your src/data files, or start fresh.');
})();
