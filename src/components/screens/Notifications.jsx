import React from 'react'
import { MESH_USERS, MESH_NOTIFS, MESH_PATH, MESH_TONES_SPEC, MESH_I18N, PROTO, getUser } from '../../data/mesh-data'
import { IcGraph, IcUser, IcReply, IcRepost, IcHeart, IcSettings, IcArrowR } from '../Icons'
import { PAvatar, PTabBar } from '../Shared'

function activateOnKey(event, action) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

export default function ScreenNotifs({ lang, nav }) {
  const t = MESH_I18N[lang]
  const kindIcon = {
    follow: <IcUser size={14}/>,
    path: <IcGraph size={14}/>,
    reply: <IcReply size={14}/>,
    repost: <IcRepost size={14}/>,
    mention: <IcGraph size={14}/>,
    like: <IcHeart size={14}/>,
  }
  return (
    <div style={{ background: PROTO.bg, height: '100%', overflow: 'auto', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 5, paddingTop: 54, paddingBottom: 0, paddingInline: 20, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(20px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>{t.notifs}</div>
          <div style={{ color: PROTO.muted }}><IcSettings size={20} weight={1.5}/></div>
        </div>
        <div style={{ display: 'flex', borderBottom: `0.5px solid ${PROTO.hair}`, fontFamily: PROTO.mono, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {[t.everything, t.mentions, lang === 'zh' ? '路径' : 'Path', t.requests].map((tab, i) => (
            <div key={tab} style={{ flex: 1, textAlign: 'center', paddingBottom: 10, color: i === 0 ? PROTO.ink : PROTO.faint, fontWeight: i === 0 ? 600 : 400, position: 'relative' }}>
              {tab}
              {i === 0 && <div style={{ position: 'absolute', bottom: -1, left: '25%', right: '25%', height: 2, background: PROTO.ink }}/>}
            </div>
          ))}
        </div>
      </div>

      {MESH_NOTIFS.map((n) => {
        const u = getUser(n.user)
        const txt = lang === 'zh' ? n.zh : n.en
        return n.highlight ? (
          <div role="button" tabIndex={0} key={`${n.kind}-${n.user}-${n.t}`} onClick={() => nav.push('network', { target: 'trump' })} onKeyDown={(event) => activateOnKey(event, () => nav.push('network', { target: 'trump' }))}
            style={{ width: 'calc(100% - 32px)', margin: '8px 16px', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', border: `0.5px solid ${PROTO.hairStrong}`, boxShadow: '0 4px 16px rgba(0,0,0,0.06)', textAlign: 'left' }}>
            <div style={{ background: PROTO.ink, color: '#fff', padding: '14px 16px 12px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', right: -4, top: 6, opacity: 0.18, pointerEvents: 'none' }}>
                <svg width="140" height="70" viewBox="0 0 140 70">
                  <path d="M4 55 C 24 22, 44 45, 70 36 S 110 14, 136 18" fill="none" stroke="#fff" strokeWidth="1.2"/>
                  {[4,36,70,104,136].map((x,j) => <circle key={j} cx={x} cy={[55,38,36,26,18][j]} r={j===0||j===4?5:3.5} fill="#fff"/>)}
                </svg>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <IcGraph size={14} stroke="#fff"/>
                <span style={{ fontFamily: PROTO.mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.65 }}>{lang === 'zh' ? '路径更新' : 'Path update'}</span>
                <span style={{ marginLeft: 'auto', fontFamily: PROTO.mono, fontSize: 10, opacity: 0.55 }}>{n.t}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
                <span style={{ fontSize: 42, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1 }}>5°</span>
                <span style={{ fontSize: 14, opacity: 0.75, lineHeight: 1.3 }}>
                  {lang === 'zh' ? '你 → Donald J. Trump' : 'You → Donald J. Trump'}
                </span>
              </div>
            </div>
            <div style={{ background: '#fff', padding: '12px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                {MESH_PATH.map((node, idx) => {
                  const nu = MESH_USERS[node.id]
                  const tone = MESH_TONES_SPEC[nu.tone % MESH_TONES_SPEC.length]
                  return (
                    <React.Fragment key={node.id}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <div style={{ width: idx === 0 || idx === 5 ? 32 : 24, height: idx === 0 || idx === 5 ? 32 : 24, borderRadius: idx === 0 || idx === 5 ? 10 : 7, background: tone, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: idx === 0 || idx === 5 ? 11 : 8, fontWeight: 600 }}>
                          {nu.initials}
                        </div>
                        <span style={{ fontFamily: PROTO.mono, fontSize: 7.5, letterSpacing: '0.03em', color: PROTO.muted, textTransform: 'uppercase' }}>
                          {idx === 0 ? (lang === 'zh' ? '你' : 'You') : idx === 5 ? (lang === 'zh' ? '目标' : 'Target') : `${idx}°`}
                        </span>
                      </div>
                      {idx < 5 && (
                        <div style={{ flex: 1, height: 1, background: PROTO.hairStrong, margin: '0 2px', marginBottom: 14 }}/>
                      )}
                    </React.Fragment>
                  )
                })}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ flex: 1, fontSize: 12, color: PROTO.muted, lineHeight: 1.35 }}>
                  <b style={{ color: PROTO.ink, fontWeight: 600 }}>{lang === 'zh' ? u.zh : u.name}</b>
                  {' '}{lang === 'zh' ? '出现在这条路径上' : 'appeared on this path'}
                </div>
                <div style={{ height: 30, padding: '0 12px', background: PROTO.ink, color: '#fff', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                  {lang === 'zh' ? '查看' : 'View'} <IcArrowR size={11} weight={2}/>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div role="button" tabIndex={0} key={`${n.kind}-${n.user}-${n.t}`} onClick={() => nav.push('profile', { userId: n.user })} onKeyDown={(event) => activateOnKey(event, () => nav.push('profile', { userId: n.user }))} style={{ width: '100%', display: 'flex', gap: 12, padding: '14px 20px', borderBottom: `0.5px solid ${PROTO.hair}`, background: 'transparent', cursor: 'pointer', textAlign: 'left' }}>
            <div style={{ width: 24, paddingTop: 4, color: PROTO.muted }}>{kindIcon[n.kind]}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <PAvatar user={u} size={30}/>
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.4, color: PROTO.ink }}>
                <b style={{ fontWeight: 600 }}>{lang === 'zh' ? u.zh : u.name}</b> {txt}
              </div>
              <div style={{ marginTop: 4, color: PROTO.faint, fontSize: 11, fontFamily: PROTO.mono }}>{n.t}</div>
            </div>
          </div>
        )
      })}
      <div style={{ height: 100 }}/>
      <PTabBar active="notifs" lang={lang} nav={nav}/>
    </div>
  )
}
