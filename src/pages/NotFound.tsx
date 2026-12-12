import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';

export function NotFound() {
  useSeo({ title: 'Page not found', path: '/404' });
  return (
    <div className="section pt-32 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-muted">This page does not exist or has moved.</p>
      <Link to="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
