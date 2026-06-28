'use client';

import React, { Suspense } from 'react';

export default function SceneErrorBoundary({ children }: { children: React.ReactNode }) {
  class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
    constructor(props: any) {
      super(props);
      this.state = { hasError: false };
    }

    static getDerivedStateFromError(_: any, error: any) {
      console.error("3D Scene Error:", error);
      return { hasError: true };
    }

    componentDidCatch(_: any, error: any) {
      console.error("Caught 3D error:", error);
    }

    render() {
      if (this.state.hasError) {
        return <div className="text-white text-center p-4">Algo salió mal en esta escena 😔</div>;
      }
      return this.props.children;
    }
  }

  return <ErrorBoundary>{children}</ErrorBoundary>;
}
