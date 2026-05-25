import React from 'react'

export default class ErrorBoundary extends React.Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[Mesh] Component error:', error, info)
  }

  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null })
    }
  }

  reset = () => {
    this.setState({ error: null })
    this.props.onReset?.()
  }

  render() {
    if (!this.state.error) return this.props.children

    const isZh = this.props.lang === 'zh'
    return (
      <div style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
        textAlign: 'center',
        fontFamily: '"Geist", -apple-system, sans-serif',
        background: '#fff',
        color: '#0a0a0a',
      }}>
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}>
          {isZh ? '页面出错了' : 'Something went wrong'}
        </div>
        <div style={{ marginTop: 8, color: '#666', fontSize: 13, lineHeight: 1.45 }}>
          {isZh ? '回到首页后可以继续浏览。' : 'Return to the feed and keep browsing.'}
        </div>
        <button type="button" onClick={this.reset} style={{
          marginTop: 18,
          height: 36,
          padding: '0 16px',
          border: '0.5px solid rgba(10,10,10,0.14)',
          borderRadius: 10,
          background: '#0a0a0a',
          color: '#fff',
          font: 'inherit',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
        }}>
          {isZh ? '回到首页' : 'Back to feed'}
        </button>
      </div>
    )
  }
}
