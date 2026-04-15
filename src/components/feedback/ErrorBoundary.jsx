import { Component } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";

// ─── Class component (required for error boundaries) ──────────────────────
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In production, send to your error tracking (e.g. Sentry)
    if (import.meta.env.DEV) {
      console.error("[ErrorBoundary]", error, info);
    }
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    const { fallback } = this.props;

    if (fallback) {
      return typeof fallback === "function"
        ? fallback({ error: this.state.error, reset: this.reset })
        : fallback;
    }

    return (
      <div className="flex flex-col items-center justify-center  min-h-[300px]' p-8 text-center">
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-4">
          <AlertTriangle size={24} className="text-red-500" strokeWidth={1.5} />
        </div>

        {/* Message */}
        <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight">
          Something went wrong
        </h3>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400 max-w-xs">
          An unexpected error occurred. Try refreshing or contact support if it
          persists.
        </p>

        {/* Error detail in dev */}
        {import.meta.env.DEV && this.state.error && (
          <pre className="mt-4 px-3 py-2 text-left text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded-lg max-w-sm overflow-auto">
            {this.state.error.message}
          </pre>
        )}

        {/* Reset */}
        <div className="mt-5">
          <Button
            variant="secondary"
            size="sm"
            iconLeft={<RefreshCw size={14} />}
            onClick={this.reset}
          >
            Try again
          </Button>
        </div>
      </div>
    );
  }
}
