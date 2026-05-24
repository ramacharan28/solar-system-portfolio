import { Component, ReactNode } from 'react';

interface Props { children: ReactNode }
interface State { hasError: boolean; error?: string }

export class WebGLErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 flex items-center justify-center z-[1]" style={{
          background: 'radial-gradient(ellipse at 50% 50%, #000820 0%, #000005 100%)',
        }}>
          <div style={{
            fontFamily: 'Orbitron, sans-serif',
            color: '#00d4ff',
            textAlign: 'center',
            padding: '40px',
            border: '1px solid rgba(0,212,255,0.3)',
            textShadow: '0 0 8px #00d4ff',
          }}>
            <div style={{ fontSize: '14px', letterSpacing: '0.2em', marginBottom: '12px', color: '#ff8800' }}>
              ⚠ SOLAR SYSTEM RENDERER
            </div>
            <div style={{ fontSize: '11px', letterSpacing: '0.15em', opacity: 0.7 }}>
              WebGL context unavailable in this environment.
            </div>
            <div style={{ fontSize: '10px', marginTop: '8px', opacity: 0.5 }}>
              Open in a full browser for the 3D experience.
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
