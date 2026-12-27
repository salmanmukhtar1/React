import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
  onRetry?: () => void;
}

// An error boundary must be a class. There is no hook for it.
class ErrorBoundary extends Component<Props, { error: Error | null }> {
  state = { error: null as Error | null };

  // 1. show something else
  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  // 2. send it to your error tracking (JavaScript ch59)
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Caught by the boundary:", error.message, info.componentStack);
  }

  retry = () => {
    this.props.onRetry?.();
    this.setState({ error: null });
  };

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert">
        <p>Something went wrong: {this.state.error.message}</p>
        <button onClick={this.retry}>Try again</button>
      </div>
    );
  }
}

export default ErrorBoundary;
