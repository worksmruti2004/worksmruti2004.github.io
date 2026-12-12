import { asset, buildMailto, filterProjects, formatRange, isRecent, youtubeId } from '../src/utils';
import { ProjectSchema } from '../src/types';

const mk = (o: Record<string, unknown>) => ProjectSchema.parse({ id: 'x', slug: 'x', title: 'T', shortDescription: 'd', state: 'published', ...o });

describe('asset()', () => {
  it('works for user sites (base "/")', () => expect(asset('images/a.png', '/')).toBe('/images/a.png'));
  it('works for project sites (base "/portfolio/")', () => expect(asset('/documents/resume.pdf', '/portfolio/')).toBe('/portfolio/documents/resume.pdf'));
  it('leaves absolute URLs alone', () => expect(asset('https://x.com/a.png', '/p/')).toBe('https://x.com/a.png'));
  it('returns empty for missing', () => expect(asset(null)).toBe(''));
});

describe('helpers', () => {
  it('formatRange', () => {
    expect(formatRange('Apr 2026', null, true)).toBe('Apr 2026 – Present');
    expect(formatRange('June 2025', 'June 2025')).toBe('June 2025');
    expect(formatRange('2022', '2026')).toBe('2022 – 2026');
  });
  it('youtubeId extracts ids', () => {
    expect(youtubeId('https://youtu.be/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(youtubeId('dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });
  it('buildMailto encodes content', () => {
    const m = buildMailto('a@b.com', 'Sam', 's@x.com', 'Hi & bye');
    expect(m.startsWith('mailto:a@b.com?subject=')).toBe(true);
    expect(m).toContain(encodeURIComponent('Hi & bye'));
  });
  it('isRecent', () => {
    const now = new Date('2026-12-12');
    expect(isRecent(mk({ dateAdded: '2026-12-01' }), now)).toBe(true);
    expect(isRecent(mk({ dateAdded: '2026-01-01' }), now)).toBe(false);
    expect(isRecent(mk({}), now)).toBe(false);
  });
});

describe('filterProjects', () => {
  const list = [
    mk({ id: 'a', slug: 'a', title: 'Robotic Arm', categories: ['robotics'], tags: ['ESP32'], status: 'completed' }),
    mk({ id: 'b', slug: 'b', title: 'Water Monitor', categories: ['embedded'], tags: ['Sensors'], featured: true }),
  ];
  const f = { query: '', category: 'all', status: 'all', sort: 'featured' as const };
  it('returns all with no filters, featured first', () => expect(filterProjects(list, f).map((p) => p.id)).toEqual(['b', 'a']));
  it('filters by category', () => expect(filterProjects(list, { ...f, category: 'robotics' }).map((p) => p.id)).toEqual(['a']));
  it('filters by keyword across tags', () => expect(filterProjects(list, { ...f, query: 'esp32' }).map((p) => p.id)).toEqual(['a']));
  it('filters by status', () => expect(filterProjects(list, { ...f, status: 'completed' }).map((p) => p.id)).toEqual(['a']));
  it('sorts by title', () => expect(filterProjects(list, { ...f, sort: 'title' }).map((p) => p.id)).toEqual(['a', 'b'].sort((x, y) => list.find((p) => p.id === x)!.title.localeCompare(list.find((p) => p.id === y)!.title))));
  it('returns empty when nothing matches', () => expect(filterProjects(list, { ...f, query: 'zzz' })).toEqual([]));
});
