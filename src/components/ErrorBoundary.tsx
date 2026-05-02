import React, { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    const { hasError } = this.state;
    const { children } = (this as any).props;

    if (hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-salon-beige px-6 text-center">
          <div>
            <h1 className="text-4xl font-serif mb-4">Désolé, une erreur est survenue.</h1>
            <p className="text-gray-600 mb-8">Veuillez rafraîchir la page ou nous contacter si le problème persiste.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-salon-black text-white uppercase tracking-widest text-sm font-bold"
            >
              Rafraîchir
            </button>
          </div>
        </div>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
