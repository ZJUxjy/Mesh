import React from 'react'
import { MESH_USERS, MESH_SEARCH_TRENDING, MESH_I18N, PROTO, PRESET_TARGETS, getUser } from '../../data/mesh-data'
import { IcSearch, IcArrowR, IcChevR, IcVerified } from '../Icons'
import { PAvatar, PTabBar, PFab } from '../Shared'

export default function ScreenSearch({ lang, nav }) {
  const t = MESH_I18N[lang]
  const [q, setQ] = React.useState('')
  const inputRef = React.useRef(null)
  const focusSearch = () => inputRef.current?.focus()
  const activateOnKey = (event, action) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      action()
    }
  }

  const allUsers = [
    ...Object.keys(PRESET_TARGETS).map(id => ({ id, hops: PRESET_TARGETS[id].pathIds.length - 1, isTarget: true })),
    { id: 'hong', hops: 1 }, { id: 'iris', hops: 2 }, { id: 'yuki', hops: 3 },
    { id: 'marcus', hops: 2 }, { id: 'jenna', hops: 3 }, { id: 'kessler', hops: 4 }, { id: 'ben', hops: 2 }, { id: 'liang', hops: 3 },
  ]
  const filtered = q.trim() === '' ? [] : allUsers.filter(item => {
    const u = getUser(item.id)
    const ql = q.toLowerCase()
    return u.name.toLowerCase().includes(ql) || u.zh.includes(q) || u.handle.toLowerCase().includes(ql) || u.role.toLowerCase().includes(ql)
  })

  return (
    <div style={{ background: PROTO.bg, height: '100%', overflow: 'auto', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 5, paddingTop: 54, paddingBottom: 12, paddingInline: 20, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(20px)', borderBottom: `0.5px solid ${PROTO.hair}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PAvatar user={MESH_USERS.me} size={32}/>
          <div style={{ flex: 1, height: 36, background: PROTO.chip, borderRadius: 10, border: `0.5px solid ${PROTO.chipBorder}`, display: 'flex', alignItems: 'center', gap: 8, paddingInline: 12 }}>
            <IcSearch size={16} weight={1.5} stroke={PROTO.muted}/>
            <input
              ref={inputRef}
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.searchPh}
              style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 14, fontFamily: PROTO.font, color: PROTO.ink }}/>
            {q && <button type="button" className="mesh-button-reset" onClick={() => setQ('')} aria-label={lang === 'zh' ? '清除搜索' : 'Clear search'} style={{ color: PROTO.muted, cursor: 'pointer', fontSize: 14 }}>×</button>}
          </div>
        </div>
      </div>

      {q.trim() === '' ? (
        <>
          <div onClick={focusSearch} style={{ margin: 20, padding: 18, background: PROTO.ink, color: '#fff', borderRadius: 16, position: 'relative', overflow: 'hidden', cursor: 'pointer' }}>
            <div style={{ fontFamily: PROTO.mono, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.7 }}>{lang === 'zh' ? '人脉树搜索' : 'Network search'}</div>
            <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 8, lineHeight: 1.25 }}>
              {lang === 'zh' ? '输入任意名字，看看你们之间隔了几个人。' : 'Type any name. See who stands between you.'}
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
              {['Sam Altman', 'Taylor Swift', 'Donald Trump'].map(s => (
                <button type="button" className="mesh-button-reset" key={s} onClick={(e) => { e.stopPropagation(); setQ(s); inputRef.current?.focus() }} style={{ padding: '4px 10px', borderRadius: 14, background: 'rgba(255,255,255,0.12)', fontSize: 12, border: '0.5px solid rgba(255,255,255,0.18)' }}>{s}</button>
              ))}
            </div>
          </div>

          <div style={{ paddingInline: 20, marginBottom: 8 }}>
            <div style={{ fontFamily: PROTO.mono, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: PROTO.muted, marginBottom: 4 }}>{t.trending}</div>
          </div>
          {MESH_SEARCH_TRENDING.map(item => (
            <div key={item.rank} style={{ padding: '12px 20px', borderTop: `0.5px solid ${PROTO.hair}`, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
              <div style={{ fontFamily: PROTO.mono, fontSize: 14, color: PROTO.muted, width: 22 }}>{String(item.rank).padStart(2, '0')}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{lang === 'zh' ? item.tag : item.en}</div>
                <div style={{ fontSize: 11, fontFamily: PROTO.mono, color: PROTO.muted, marginTop: 2 }}>{item.posts}</div>
              </div>
              <IcChevR size={14} stroke={PROTO.faint}/>
            </div>
          ))}
        </>
      ) : (
        <>
          <div style={{ paddingInline: 20, marginTop: 12, marginBottom: 4 }}>
            <div style={{ fontFamily: PROTO.mono, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: PROTO.muted }}>{lang === 'zh' ? `${filtered.length} 个结果` : `${filtered.length} matches`}</div>
          </div>
          {filtered.map(item => {
            const u = getUser(item.id)
            return (
              <div key={item.id} style={{ padding: '12px 20px', borderTop: `0.5px solid ${PROTO.hair}`, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                <PAvatar user={u} size={42} onClick={() => nav.push('profile', { userId: item.id })} ariaLabel={lang === 'zh' ? `打开${u.zh}主页` : `Open ${u.name} profile`}/>
                <div role="button" tabIndex={0} style={{ flex: 1, minWidth: 0, textAlign: 'left', cursor: 'pointer' }} onClick={() => nav.push('profile', { userId: item.id })} onKeyDown={(event) => activateOnKey(event, () => nav.push('profile', { userId: item.id }))}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                    <span style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{lang === 'zh' ? u.zh : u.name}</span>
                    {item.isTarget && <span style={{ flexShrink: 0 }}><IcVerified size={12}/></span>}
                    <span style={{ fontFamily: PROTO.mono, fontSize: 9, padding: '2px 6px', background: PROTO.chip, border: `0.5px solid ${PROTO.chipBorder}`, borderRadius: 3, letterSpacing: '0.05em', flexShrink: 0 }}>{item.hops}°</span>
                  </div>
                  <div style={{ color: PROTO.muted, fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>@{u.handle} · {u.role}</div>
                </div>
                {item.isTarget && (
                  <button type="button" className="mesh-button-reset" onClick={(e) => { e.stopPropagation(); nav.push('network', { target: item.id }) }} style={{ height: 30, padding: '0 12px', borderRadius: 8, background: PROTO.ink, color: '#fff', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600 }}>
                    {t.showPath} <IcArrowR size={11} weight={2}/>
                  </button>
                )}
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div style={{ padding: 40, textAlign: 'center', color: PROTO.muted }}>
              <div style={{ fontFamily: PROTO.mono, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>{lang === 'zh' ? '没有结果' : 'No matches'}</div>
              <div style={{ fontSize: 14 }}>{lang === 'zh' ? '试试 "Sam Altman" 或 "Taylor Swift"' : 'Try "Sam Altman" or "Taylor Swift"'}</div>
            </div>
          )}
        </>
      )}

      <div style={{ height: 100 }}/>
      <PFab nav={nav}/>
      <PTabBar active="search" lang={lang} nav={nav}/>
    </div>
  )
}
