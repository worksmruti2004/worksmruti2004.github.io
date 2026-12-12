import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode; fallbackLabel?: string }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err: unknown) { console.error(err); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="panel m-6 p-6 text-center">
        <p className="font-display text-lg font-semibold">{this.props.fallbackLabel ?? 'Something went wrong on this page.'}</p>
        <button className="btn-ghost mt-4" onClick={() => location.reload()}>Reload page</button>
      </div>
    );
  }
}
