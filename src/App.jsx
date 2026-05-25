import React from 'react'
import './index.css'
import { PROTO } from './data/mesh-data'
import { IOSDevice, IOSStatusBar } from './components/IOSFrame'
import { PMark, PToast } from './components/Shared'
import ErrorBoundary from './components/ErrorBoundary'
import ScreenFeed from './components/screens/Feed'
import ScreenNetwork from './components/screens/Network'
import ScreenProfile from './components/screens/Profile'
import ScreenPostDetail from './components/screens/PostDetail'
import ScreenCompose from './components/screens/Compose'
import ScreenSearch from './components/screens/Search'
import ScreenNotifs from './components/screens/Notifications'
import ScreenDMs from './components/screens/DMs'
import ScreenDMThread from './components/screens/DMThread'

const TAB_SCREENS = ['feed', 'search', 'network', 'notifs', 'dms', 'myprofile']

function validNavStack(value) {
  return Array.isArray(value) && value.length > 0 && value.every(entry => (
    entry && typeof entry === 'object' && typeof entry.screen === 'string'
  ))
}

export default function App() {
  const [lang, setLang] = React.useState('en')
  const [defaultLayout, setDefaultLayout] = React.useState('curve')

  const [stack, setStack] = React.useState(() => {
    try {
      const raw = localStorage.getItem('mesh.nav')
      if (raw) {
        const parsed = JSON.parse(raw)
        if (validNavStack(parsed)) return parsed
        console.warn('[Mesh] Ignoring invalid nav state:', parsed)
      }
    } catch (e) {
      console.warn('[Mesh] Failed to restore nav state:', e)
    }
    return [{ screen: 'feed' }]
  })
  React.useEffect(() => {
    try {
      localStorage.setItem('mesh.nav', JSON.stringify(stack))
    } catch (e) {
      console.warn('[Mesh] Failed to persist nav state:', e)
    }
  }, [stack])

  const [toast, setToast] = React.useState('')
  const toastTimer = React.useRef()
  const showToast = (m) => {
    setToast(m)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 1800)
  }
  React.useEffect(() => {
    return () => clearTimeout(toastTimer.current)
  }, [])

  const top = stack[stack.length - 1]
  const nav = {
    current: top,
    push: (screen, params = {}) => setStack(s => [...s, { screen, ...params }]),
    go: (screen, params = {}) => setStack(s => {
      if (TAB_SCREENS.includes(screen)) return [{ screen, ...params }]
      return [...s, { screen, ...params }]
    }),
    replace: (screen, params = {}) => setStack([{ screen, ...params }]),
    back: () => setStack(s => s.length > 1 ? s.slice(0, -1) : s),
  }

  const screenFor = (entry) => {
    const props = { lang, nav, params: entry, onToast: showToast }
    switch (entry.screen) {
      case 'feed':       return <ScreenFeed {...props}/>
      case 'network':    return <ScreenNetwork {...props} defaultLayout={defaultLayout}/>
      case 'profile':    return <ScreenProfile {...props}/>
      case 'postDetail': return <ScreenPostDetail {...props}/>
      case 'compose':    return <ScreenCompose {...props}/>
      case 'search':     return <ScreenSearch {...props}/>
      case 'notifs':     return <ScreenNotifs {...props}/>
      case 'dms':        return <ScreenDMs {...props}/>
      case 'dmThread':   return <ScreenDMThread {...props}/>
      case 'myprofile':  return <ScreenProfile {...props} params={{ userId: 'me' }}/>
      default:           return <ScreenFeed {...props}/>
    }
  }

  const [tweaksOpen, setTweaksOpen] = React.useState(false)
  const screenKey = JSON.stringify(top)

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: '#f5f4ef',
      backgroundImage: 'radial-gradient(rgba(10,10,10,0.06) 0.8px, transparent 0.8px)',
      backgroundSize: '22px 22px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: '"Geist", -apple-system, sans-serif', color: '#0a0a0a',
      overflow: 'hidden',
    }}>
      <div style={{ position: 'fixed', top: 28, left: 32, display: 'flex', alignItems: 'center', gap: 10, color: '#0a0a0a' }}>
        <PMark size={20}/>
        <span style={{ fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>Mesh</span>
        <span style={{ marginLeft: 10, padding: '2px 8px', background: '#0a0a0a', color: '#fff', borderRadius: 4, fontFamily: '"Geist Mono", monospace', fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
          {lang === 'zh' ? '可点击原型' : 'Interactive prototype'}
        </span>
      </div>
      <div style={{ position: 'fixed', top: 28, right: 32, fontFamily: '"Geist Mono", monospace', fontSize: 11, letterSpacing: '0.06em', color: '#6b6b6b', textTransform: 'uppercase', textAlign: 'right' }}>
        <div>{lang === 'zh' ? '尝试以下流程：' : 'Try these flows:'}</div>
        <div style={{ marginTop: 4, color: '#0a0a0a' }}>{lang === 'zh' ? '推文 →@特朗普 → "查看路径"' : 'Post → @Trump → "Show path"'}</div>
        <div style={{ color: '#0a0a0a' }}>{lang === 'zh' ? '探索 → 搜索 "Sam Altman"' : 'Explore → search "Sam Altman"'}</div>
        <div style={{ color: '#0a0a0a' }}>{lang === 'zh' ? '人脉树 → 点中间节点 → 请求引荐' : 'Network → tap node → request intro'}</div>
      </div>

      <div style={{ position: 'relative' }}>
        <IOSDevice width={390} height={844} dark={false}>
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 47 }}>
            <div style={{ position: 'absolute', inset: 0 }}>
              <ErrorBoundary
                resetKey={screenKey}
                lang={lang}
                onReset={() => nav.replace('feed')}
              >
                {screenFor(top)}
              </ErrorBoundary>
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 99, pointerEvents: 'none' }}>
              <IOSStatusBar dark={false}/>
            </div>
            <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 134, height: 5, background: '#000', borderRadius: 3, opacity: 0.85, zIndex: 100 }}/>
            <PToast message={toast} visible={!!toast}/>
          </div>
        </IOSDevice>
      </div>

      <div style={{ position: 'fixed', bottom: 22, left: '50%', transform: 'translateX(-50%)', fontFamily: '"Geist Mono", monospace', fontSize: 10, letterSpacing: '0.1em', color: '#999', textTransform: 'uppercase' }}>
        {lang === 'zh' ? '齿轮按钮可切换语言和布局' : 'Use the gear icon to switch language & layout'}
      </div>

      {/* Tweaks toggle */}
      <button type="button" className="mesh-button-reset" onClick={() => setTweaksOpen(o => !o)} aria-label={lang === 'zh' ? '打开设置' : 'Open settings'} style={{
        position: 'fixed', bottom: 16, right: 16, width: 40, height: 40, borderRadius: 12,
        background: 'rgba(250,249,247,.78)', backdropFilter: 'blur(24px)',
        border: '0.5px solid rgba(255,255,255,.6)',
        boxShadow: '0 1px 0 rgba(255,255,255,.5) inset, 0 12px 40px rgba(0,0,0,.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', color: '#29261b', zIndex: 9999,
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 19.4 9c.2.4.5.7 1 .8H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>
        </svg>
      </button>

      {/* Tweaks panel */}
      {tweaksOpen && (
        <div style={{
          position: 'fixed', right: 16, bottom: 64, zIndex: 9998, width: 280,
          background: 'rgba(250,249,247,.78)', color: '#29261b',
          backdropFilter: 'blur(24px) saturate(160%)', WebkitBackdropFilter: 'blur(24px) saturate(160%)',
          border: '.5px solid rgba(255,255,255,.6)', borderRadius: 14,
          boxShadow: '0 1px 0 rgba(255,255,255,.5) inset, 0 12px 40px rgba(0,0,0,.18)',
          font: '11.5px/1.4 ui-sans-serif, system-ui, -apple-system, sans-serif',
          overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 8px 10px 14px' }}>
            <b style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.01em' }}>Tweaks</b>
            <button type="button" onClick={() => setTweaksOpen(false)} aria-label={lang === 'zh' ? '关闭设置' : 'Close settings'} style={{ appearance: 'none', border: 0, background: 'transparent', color: 'rgba(41,38,27,.55)', width: 22, height: 22, borderRadius: 6, cursor: 'pointer', fontSize: 13, lineHeight: 1 }}>✕</button>
          </div>
          <div style={{ padding: '2px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'rgba(41,38,27,.45)' }}>
              {lang === 'zh' ? '语言' : 'Language'}
            </div>
            <div style={{ position: 'relative', display: 'flex', padding: 2, borderRadius: 8, background: 'rgba(0,0,0,.06)' }}>
              <div style={{
                position: 'absolute', top: 2, bottom: 2, borderRadius: 6,
                background: 'rgba(255,255,255,.9)', boxShadow: '0 1px 2px rgba(0,0,0,.12)',
                transition: 'left .15s, width .15s',
                left: lang === 'en' ? '2px' : 'calc(50% + 0px)',
                width: 'calc(50% - 2px)',
              }} />
              {[{ v: 'en', l: 'English' }, { v: 'zh', l: '中文' }].map(o => (
                <button type="button" key={o.v} onClick={() => setLang(o.v)} aria-pressed={lang === o.v} style={{
                  appearance: 'none', position: 'relative', zIndex: 1, flex: 1, border: 0,
                  background: 'transparent', color: 'inherit', font: 'inherit', fontWeight: 500,
                  minHeight: 22, borderRadius: 6, cursor: 'pointer', padding: '4px 6px',
                }}>{o.l}</button>
              ))}
            </div>

            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'rgba(41,38,27,.45)', paddingTop: 10 }}>
              {lang === 'zh' ? '人脉树' : 'Network'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(41,38,27,.72)' }}>
                <span style={{ fontWeight: 500 }}>{lang === 'zh' ? '默认布局' : 'Default layout'}</span>
              </div>
              <select value={defaultLayout} onChange={(e) => setDefaultLayout(e.target.value)} style={{
                appearance: 'none', boxSizing: 'border-box', width: '100%', height: 26, padding: '0 8px',
                border: '.5px solid rgba(0,0,0,.1)', borderRadius: 7,
                background: 'rgba(255,255,255,.6)', color: 'inherit', font: 'inherit', outline: 'none',
                paddingRight: 22,
                backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>\")",
                backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center',
              }}>
                {[
                  { value: 'curve', label: lang === 'zh' ? '曲线' : 'Curve' },
                  { value: 'radial', label: lang === 'zh' ? '放射' : 'Radial' },
                  { value: 'orbital', label: lang === 'zh' ? '轨道' : 'Orbital' },
                  { value: 'stair', label: lang === 'zh' ? '阶梯' : 'Stair' },
                ].map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'rgba(41,38,27,.45)', paddingTop: 10 }}>
              {lang === 'zh' ? '快速跳转' : 'Quick jump'}
            </div>
            {[
              { id: 'feed', label: lang === 'zh' ? '回到首页' : 'Back to feed', action: () => nav.replace('feed') },
              { id: 'network', label: lang === 'zh' ? '打开人脉树' : 'Open Network', action: () => nav.replace('network', { target: 'trump' }) },
              { id: 'trump-profile', label: lang === 'zh' ? '特朗普主页' : "Trump’s profile", action: () => nav.replace('profile', { userId: 'trump' }) },
              { id: 'intro-dm', label: lang === 'zh' ? '请求引荐 (DM)' : 'Request intro (DM)', action: () => nav.replace('dmThread', { user: 'hong', broker: true, target: 'marcus' }) },
            ].map((btn) => (
              <button type="button" key={btn.id} onClick={() => { btn.action(); setTweaksOpen(false) }} style={{
                appearance: 'none', height: 26, padding: '0 12px', border: 0, borderRadius: 7,
                background: 'rgba(0,0,0,.78)', color: '#fff', font: 'inherit', fontWeight: 500, cursor: 'pointer',
              }}>{btn.label}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
