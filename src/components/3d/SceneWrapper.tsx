'use client';

import { Suspense, Component, type ReactNode } from 'react';
import styles from './SceneWrapper.module.css';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneWrapperProps {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
}

export function SceneWrapper({ children, className, fallback }: SceneWrapperProps) {
  const fallbackContent = fallback || <WebGLFallback />;

  return (
    <div className={`${styles.wrapper} ${className || ''}`}>
      <SceneErrorBoundary fallback={fallbackContent}>
        <Suspense fallback={fallbackContent}>
          {children}
        </Suspense>
      </SceneErrorBoundary>
    </div>
  );
}

export function WebGLFallback() {
  return (
    <div className={styles.fallback} aria-hidden="true">
      <div className={styles.fallbackOrb} />
      <div className={styles.fallbackRing} />
      <div className={styles.fallbackRing2} />
    </div>
  );
}
