import '@testing-library/jest-dom/vitest';

// Exercise draft filtering without publishing an actual unpublished project.
vi.mock('../src/data/projects.json', async (importOriginal) => {
  const source = await importOriginal<{ default: typeof import('../src/data/projects.json') }>();
  return { default: [...source.default, {
    id: 'test-draft', slug: 'test-draft', state: 'draft',
    title: 'Synthetic draft', shortDescription: 'Test fixture',
  }] };
});
