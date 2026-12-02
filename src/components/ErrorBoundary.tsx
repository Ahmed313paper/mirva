import React from 'react';
import {TRANSLATIONS, type Locale} from '../config/i18n';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  render() {
    if (this.state.hasError) {
      let locale: Locale = 'ar';
      try {
        locale = document.documentElement.lang === 'en' ? 'en' : 'ar';
      } catch {
        locale = 'ar';
      }
      const copy = TRANSLATIONS[locale].controls;

      return (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#050708] px-6 text-center text-[#F8FAFC]">
          <h1 className="text-xl font-bold">{copy.errorTitle}</h1>
          <p className="mt-2 max-w-md text-sm text-[#94A3B8]">
            {copy.errorBody}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#050708]"
          >
            {copy.errorReload}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
