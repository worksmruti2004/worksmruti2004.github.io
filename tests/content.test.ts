import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { schemas, ProjectSchema } from '../src/types';
import { projects, allProjects } from '../src/data';

const load = (n: string) => JSON.parse(readFileSync(join(__dirname, '../src/data', `${n}.json`), 'utf8'));

describe('content files', () => {
  for (const name of Object.keys(schemas) as (keyof typeof schemas)[]) {
    it(`${name}.json matches its schema`, () => {
      const r = schemas[name].safeParse(load(name));
      expect(r.success, r.success ? '' : JSON.stringify(r.error.issues)).toBe(true);
    });
  }
  it('drafts are excluded from the public list', () => {
    expect(allProjects.some((p) => p.state === 'draft')).toBe(true);
    expect(projects.every((p) => p.state === 'published')).toBe(true);
  });
  it('project slugs are unique', () => {
    const s = allProjects.map((p) => p.slug);
    expect(new Set(s).size).toBe(s.length);
  });
  it('publishes the five résumé projects', () => expect(projects).toHaveLength(5));
  it('does not publish a phone number', () => {
    expect(load('profile').contact.phone).toBeFalsy();
    expect(load('settings').contact.showPhone).toBe(false);
  });
  it('degrades gracefully with minimal project data', () => {
    expect(ProjectSchema.safeParse({ id: 'm', slug: 'm', title: 'M', shortDescription: 's' }).success).toBe(true);
  });
  it('rejects a bad slug', () => {
    expect(ProjectSchema.safeParse({ id: 'm', slug: 'Bad Slug', title: 'M', shortDescription: 's' }).success).toBe(false);
  });
  it('only offers a real résumé when enabled', () => {
    const { resume } = load('settings');
    if (resume.enabled) {
      expect(resume.isPlaceholder).toBe(false);
      expect(resume.path).toMatch(/\.pdf$/i);
      expect(existsSync(join(__dirname, '../public', resume.path))).toBe(true);
    } else {
      expect(existsSync(join(__dirname, '../public/documents/resume.pdf'))).toBe(false);
    }
  });
  it('keeps draft content out of the repository', () => {
    expect(load('projects').every((p: { state: string }) => p.state === 'published')).toBe(true);
  });
  it('excludes placeholder certificate records', () => {
    expect(load('certificates').some((c: { placeholder?: boolean }) => c.placeholder)).toBe(false);
  });
});
