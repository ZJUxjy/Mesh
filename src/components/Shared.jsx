import React from 'react'
import { MESH_TONES_SPEC, MESH_I18N, PROTO } from '../data/mesh-data'
import { IcHome, IcGraph, IcSearch, IcBell, IcMail, IcUser, IcPlus } from './Icons'

export function PAvatar({ user, size = 40, onClick, ariaLabel }) {
  const tone = MESH_TONES_SPEC[user.tone % MESH_TONES_SPEC.length]
  const init = user.initials.length > 2 ? user.initials.slice(0, 1) : user.initials
  const style = {
    width: size, height: size, borderRadius: size * 0.28, background: tone,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontFamily: PROTO.font, fontWeight: 600,
    fontSize: size * 0.40, letterSpacing: '-0.02em', flexShrink: 0,
    cursor: onClick ? 'pointer' : 'default', lineHeight: 1,
  }

  if (onClick) {
    return (
      <button type="button" className="mesh-button-reset" onClick={onClick} aria-label={ariaLabel || user.name} style={style}>
        {init}
      </button>
    )
  }

  return <div style={style}>{init}</div>
}

export function PMark({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <circle cx="3" cy="3" r="1.5" fill="currentColor"/>
      <circle cx="13" cy="3" r="1.5" fill="currentColor"/>
      <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
      <circle cx="3" cy="13" r="1.5" fill="currentColor"/>
      <circle cx="13" cy="13" r="1.5" fill="currentColor"/>
      <path d="M3.8 3.8L7.2 7.2M12.2 3.8L8.8 7.2M7.2 8.8L3.8 12.2M8.8 8.8L12.2 12.2" stroke="currentColor" strokeWidth="1"/>
    </svg>
  )
}

export function PTabBar({ active, lang, nav }) {
  const t = MESH_I18N[lang]
  const tabs = [
    { id: 'feed',    icon: IcHome,   label: t.feed,    target: 'feed' },
    { id: 'search',  icon: IcSearch, label: t.search,  target: 'search' },
    { id: 'network', icon: IcGraph,  label: t.network, target: 'network' },
    { id: 'notifs',  icon: IcBell,   label: t.notifs,  target: 'notifs' },
    { id: 'dms',     icon: IcMail,   label: t.dm,      target: 'dms' },
    { id: 'myprofile', icon: IcUser, label: lang === 'zh' ? '我' : 'Profile', target: 'myprofile' },
  ]
  return (
    <nav aria-label={lang === 'zh' ? '主导航' : 'Primary'} style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      height: 84, paddingBottom: 24, paddingTop: 8,
      background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      borderTop: `0.5px solid ${PROTO.hairStrong}`,
      display: 'flex', alignItems: 'center',
      fontFamily: PROTO.font, zIndex: 50,
    }}>
      {tabs.map(tab => {
        const Ic = tab.icon
        const isActive = active === tab.id
        return (
          <button type="button" className="mesh-button-reset" key={tab.id} onClick={() => nav.go(tab.target)} aria-current={isActive ? 'page' : undefined} style={{
            flex: 1,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            color: isActive ? PROTO.ink : PROTO.faint,
            paddingTop: 4, paddingBottom: 2,
            position: 'relative', cursor: 'pointer',
          }}>
            {isActive && (
              <div style={{ position: 'absolute', top: -4, width: 24, height: 2, background: PROTO.ink, borderRadius: 1 }}/>
            )}
            <Ic size={21} weight={isActive ? 2 : 1.5}/>
            <span style={{ fontSize: 9, fontFamily: PROTO.mono, letterSpacing: '0.03em', textTransform: 'uppercase', lineHeight: 1 }}>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export function PFab({ nav }) {
  return (
    <button type="button" className="mesh-button-reset" onClick={() => nav.push('compose')} aria-label="Compose new post" style={{
      position: 'absolute', right: 16, bottom: 100, width: 52, height: 52,
      background: PROTO.accent, color: '#fff', borderRadius: 26,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 8px 24px rgba(0,0,0,0.20), 0 2px 6px rgba(0,0,0,0.08)',
      zIndex: 40, cursor: 'pointer',
      transition: 'transform .15s', transform: 'scale(1)',
    }}
    onPointerDown={(e) => e.currentTarget.style.transform = 'scale(0.94)'}
    onPointerUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
    onPointerLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
      <IcPlus size={22} weight={2}/>
    </button>
  )
}

export function PToast({ message, visible }) {
  return (
    <div style={{
      position: 'absolute', top: 64, left: '50%', transform: `translateX(-50%) translateY(${visible ? 0 : -20}px)`,
      opacity: visible ? 1 : 0, background: PROTO.ink, color: '#fff',
      padding: '10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 500,
      fontFamily: PROTO.font, zIndex: 200, transition: 'all .25s',
      boxShadow: '0 8px 24px rgba(0,0,0,0.18)', pointerEvents: 'none',
      whiteSpace: 'nowrap',
    }}>{message}</div>
  )
}
