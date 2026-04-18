import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { err: Error | null }

/** Catches render-time crashes so the entire app shell doesn't blank out.
 *  Shows a minimal recovery sheet consistent with the dark UI. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { err: null }

  static getDerivedStateFromError(err: Error): State { return { err } }

  componentDidCatch(err: Error, info: ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error('[NutriSnap] render error', err, info.componentStack)
  }

  reset = () => this.setState({ err: null })

  render() {
    if (!this.state.err) return this.props.children
    return (
      <div style={{
        minHeight:'100vh',background:'#0B0B0C',color:'#EAEAEA',
        display:'flex',alignItems:'center',justifyContent:'center',padding:24,
        fontFamily:"-apple-system,BlinkMacSystemFont,'SF Pro Display','Segoe UI',system-ui,sans-serif",
      }}>
        <div style={{maxWidth:360,textAlign:'center'}}>
          <div style={{fontSize:10,fontWeight:600,color:'#C6A85E',letterSpacing:2,textTransform:'uppercase',marginBottom:12}}>
            Something broke
          </div>
          <div style={{fontSize:18,fontWeight:700,marginBottom:10,letterSpacing:-0.3}}>
            The app hit an unexpected error
          </div>
          <div style={{fontSize:12,color:'#8F8F8F',marginBottom:20,lineHeight:1.6,wordBreak:'break-word'}}>
            {this.state.err.message || 'Unknown error'}
          </div>
          <button
            onClick={this.reset}
            style={{
              background:'#3BAA6D',color:'#fff',border:'none',borderRadius:12,
              padding:'12px 22px',fontSize:13,fontWeight:600,cursor:'pointer',
              fontFamily:'inherit',
            }}>
            Try again
          </button>
          <div style={{fontSize:10,color:'#505054',marginTop:16}}>
            Your logged data is safe in local storage.
          </div>
        </div>
      </div>
    )
  }
}
