import React, { Component } from 'react';
import type { ReactNode } from 'react';
import type { RemoteViews } from './remoteViews';

interface Props {
  label: string;
  fallback: RemoteViews['Unavailable'];
  onRetry: () => void;
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class RemoteErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.warn(`[Federation] ${this.props.label}: ${error.message}`);
  }

  render() {
    if (!this.state.error) return this.props.children;

    const Unavailable = this.props.fallback;
    return (
      <Unavailable label={this.props.label} onRetry={this.props.onRetry} />
    );
  }
}
