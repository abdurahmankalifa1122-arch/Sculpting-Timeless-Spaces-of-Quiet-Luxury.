import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  sectionName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-8 max-w-4xl rounded-2xl border border-[#1C1B19]/12 bg-[#EFECE6] p-8 text-center">
          <p className="text-xs uppercase tracking-[0.18em] text-[#C5A059]">
            MAHI DECOR Atelier
          </p>
          <h3 className="font-display mt-2 text-2xl text-[#1C1B19]">
            {this.props.sectionName
              ? `${this.props.sectionName} is temporarily unavailable`
              : 'Section temporarily unavailable'}
          </h3>
          <p className="mt-2 text-sm text-[#6E6A63]">
            Please refresh the view or contact our private concierge for direct
            portfolio access.
          </p>
          <button
            type="button"
            onClick={() => this.setState({hasError: false})}
            className="mt-5 inline-flex items-center justify-center rounded-lg border border-[#1C1B19]/20 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-[#1C1B19] transition-colors hover:border-[#C5A059] hover:text-[#B08B43]"
          >
            Reload Section
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
