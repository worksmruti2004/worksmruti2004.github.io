import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProjectsSection } from '../src/sections/Projects';
import { ProjectDetail } from '../src/pages/ProjectDetail';
import { Lightbox } from '../src/components/Lightbox';
import { Contact } from '../src/sections/Contact';
import { projects } from '../src/data';

const wrap = (ui: React.ReactNode, path = '/') => render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);

describe('Projects section', () => {
  it('renders all published projects', () => {
    wrap(<ProjectsSection />);
    expect(screen.getAllByRole('article')).toHaveLength(projects.length);
  });
  it('filters by category', () => {
    wrap(<ProjectsSection />);
    fireEvent.click(screen.getByRole('button', { name: 'Robotics' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });
  it('searches by keyword and shows the empty state', () => {
    wrap(<ProjectsSection />);
    fireEvent.change(screen.getByLabelText('Search projects'), { target: { value: 'peltier' } });
    expect(screen.getAllByRole('article')).toHaveLength(1);
    fireEvent.change(screen.getByLabelText('Search projects'), { target: { value: 'nonexistent' } });
    expect(screen.getByText('No projects match.')).toBeInTheDocument();
  });
  it('does not show the draft project', () => {
    wrap(<ProjectsSection />);
    expect(screen.queryByText(/Synthetic draft/)).toBeNull();
  });
});

describe('Project detail page', () => {
  const route = (path: string) => wrap(<Routes><Route path="/projects/:slug" element={<ProjectDetail />} /><Route path="*" element={<p>other</p>} /></Routes>, path);
  it('renders a project and hides sections with no data', () => {
    route('/projects/6-dof-robotic-arm');
    expect(screen.getByRole('heading', { level: 1, name: '6 DOF Robotic Arm' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    for (const h of ['Circuit diagram', 'Block diagram', 'Flowchart', 'Demonstration videos', 'Project report', 'Testing methodology', 'Future scope', 'Challenges faced']) {
      expect(screen.queryByRole('heading', { name: h })).toBeNull();
    }
    expect(screen.queryByText(/Source code/)).toBeNull();
  });
  it('shows a not-found view for unknown or draft slugs', () => {
    route('/projects/test-draft');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});

describe('Lightbox', () => {
  const items = [{ src: 'images/a.png', alt: 'A' }, { src: 'images/b.png', alt: 'B', caption: 'Second' }];
  it('navigates, zooms and closes with the keyboard', () => {
    const onClose = vi.fn();
    const Host = () => { const [i, setI] = useIndexState(); return <Lightbox items={items} index={i} onIndex={setI} onClose={onClose} />; };
    render(<Host />);
    const dlg = screen.getByRole('dialog');
    expect(within(dlg).getByText('1 / 2')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(within(dlg).getByText('2 / 2')).toBeInTheDocument();
    expect(within(dlg).getByText('Second')).toBeInTheDocument();
    fireEvent.click(within(dlg).getByRole('button', { name: 'Zoom in' }));
    expect(within(dlg).getByRole('button', { name: 'Zoom out' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });
});
import { useState } from 'react';
function useIndexState() { return useState(0); }

describe('Contact form', () => {
  it('uses mailto and never claims a message was sent', () => {
    const loc = { href: '' };
    Object.defineProperty(window, 'location', { value: loc, writable: true });
    wrap(<Contact />);
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Sam' } });
    fireEvent.change(screen.getByLabelText('Your email'), { target: { value: 's@x.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } });
    fireEvent.click(screen.getByRole('button', { name: 'Open in email app' }));
    expect(loc.href.startsWith('mailto:')).toBe(true);
    expect(screen.getByRole('status').textContent).toMatch(/Nothing is sent until you press Send/);
    expect(screen.queryByText(/message (has been )?sent/i)).toBeNull();
  });
});
