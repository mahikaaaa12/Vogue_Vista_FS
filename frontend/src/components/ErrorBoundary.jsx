import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("VogueVista React Error Boundary caught an exception:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          backgroundColor: '#121212',
          color: '#FAF8F5',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center',
          fontFamily: 'Cinzel, serif'
        }}>
          <div style={{
            padding: '1.5rem',
            borderRadius: '50%',
            backgroundColor: 'rgba(198, 161, 106, 0.1)',
            border: '1px solid #C6A16A',
            color: '#C6A16A',
            marginBottom: '1.5rem'
          }}>
            <AlertTriangle size={48} />
          </div>

          <h1 style={{ fontSize: '2rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
            Analysis Experience Interrupted
          </h1>
          
          <p style={{ fontFamily: 'Inter, sans-serif', color: '#A0A0A0', maxWidth: '500px', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            {this.state.error?.message || "An unexpected error occurred while rendering the analysis view. Click below to return to home."}
          </p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={() => window.location.reload()}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.8rem 1.8rem',
                borderRadius: '9999px',
                border: '1px solid #C6A16A',
                backgroundColor: 'transparent',
                color: '#C6A16A',
                cursor: 'pointer',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase'
              }}
            >
              <RefreshCw size={14} />
              Reload Application
            </button>
            <button
              onClick={this.handleReset}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.8rem 1.8rem',
                borderRadius: '9999px',
                border: 'none',
                backgroundColor: '#C6A16A',
                color: '#000000',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase'
              }}
            >
              <Home size={14} />
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
