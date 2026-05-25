import React from 'react'
import { MESH_DMS, MESH_I18N, PROTO, getUser } from '../../data/mesh-data'
import { IcGraph, IcSearch, IcPlus } from '../Icons'
import { PAvatar, PTabBar } from '../Shared'

function activateOnKey(event, action) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

export default function ScreenDMs({ lang, nav }) {
  const t = MESH_I18N[lang]
  return (
    <div style={{ background: PROTO.bg, height: '100%', overflow: 'auto', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 5, paddingTop: 54, paddingBottom: 12, paddingInline: 20, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(20px)', borderBottom: `0.5px solid ${PROTO.hair}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>{t.dm}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 8, border: `0.5px solid ${PROTO.hairStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcSearch size={16}/></div>
            <div aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 8, background: PROTO.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcPlus size={16} weight={2}/></div>
          </div>
        </div>
      </div>

      <div role="button" tabIndex={0} onClick={() => nav.push('dmThread', { user: 'hong', broker: true, target: 'marcus' })} onKeyDown={(event) => activateOnKey(event, () => nav.push('dmThread', { user: 'hong', broker: true, target: 'marcus' }))} style={{ width: 'calc(100% - 32px)', margin: 16, border: `0.5px solid ${PROTO.hairStrong}`, borderRadius: 12, padding: 14, background: PROTO.highlight, cursor: 'pointer', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <IcGraph size={14}/>
          <div style={{ fontFamily: PROTO.mono, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>{t.introNote}</div>
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.4 }}>
          {lang === 'zh' ? <>林晓 可以帮你引荐 <b>Marcus Reed</b>。</> : <>Hong can broker an intro to <b>Marcus Reed</b>.</>}
        </div>
      </div>

      {MESH_DMS.map((dm) => {
        const u = getUser(dm.user)
        return (
          <div role="button" tabIndex={0} key={dm.user} onClick={() => nav.push('dmThread', { user: dm.user })} onKeyDown={(event) => activateOnKey(event, () => nav.push('dmThread', { user: dm.user }))} style={{ width: '100%', display: 'flex', gap: 12, padding: '14px 20px', alignItems: 'center', background: dm.active ? '#fafafa' : 'transparent', borderBottom: `0.5px solid ${PROTO.hair}`, cursor: 'pointer', textAlign: 'left' }}>
            <PAvatar user={u} size={48}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, minWidth: 0 }}>
                <span style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', flexShrink: 0 }}>{lang === 'zh' ? u.zh : u.name}</span>
                <span style={{ color: PROTO.faint, fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>@{u.handle}</span>
                <span style={{ marginLeft: 'auto', color: PROTO.faint, fontSize: 11, fontFamily: PROTO.mono, flexShrink: 0 }}>{dm.t}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <div style={{ flex: 1, color: dm.unread ? PROTO.ink : PROTO.muted, fontSize: 13, fontWeight: dm.unread ? 500 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {lang === 'zh' ? dm.zh : dm.en}
                </div>
                {dm.unread > 0 && (
                  <div style={{ background: PROTO.ink, color: '#fff', fontSize: 10, fontFamily: PROTO.mono, padding: '1px 6px', borderRadius: 8, minWidth: 16, textAlign: 'center', fontWeight: 600 }}>{dm.unread}</div>
                )}
              </div>
            </div>
          </div>
        )
      })}
      <div style={{ height: 100 }}/>
      <PTabBar active="dms" lang={lang} nav={nav}/>
    </div>
  )
}
