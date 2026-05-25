import React from 'react'
import { MESH_USERS, MESH_POSTS, MESH_I18N, PROTO, getUser } from '../../data/mesh-data'
import { IcGraph, IcArrowR, IcMore, IcReply, IcRepost, IcHeart, IcViews, IcShare, IcSparkle } from '../Icons'
import { PAvatar, PMark, PTabBar, PFab } from '../Shared'

function activateOnKey(event, action) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

export function PPost({ post, lang, nav }) {
  const u = getUser(post.user)
  const body = lang === 'zh' ? post.zh : post.en
  return (
    <div style={{ display: 'flex', gap: 12, padding: '14px 20px', borderBottom: `0.5px solid ${PROTO.hair}` }}>
      <div style={{ alignSelf: 'flex-start' }}>
        <PAvatar user={u} size={40} onClick={() => nav.push('profile', { userId: post.user })} ariaLabel={lang === 'zh' ? `打开${u.zh}主页` : `Open ${u.name} profile`}/>
      </div>
      <div role="button" tabIndex={0} onClick={() => nav.push('postDetail', { postId: post.id })} onKeyDown={(event) => activateOnKey(event, () => nav.push('postDetail', { postId: post.id }))} style={{ flex: 1, minWidth: 0, fontFamily: PROTO.font, textAlign: 'left', cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 2, minWidth: 0 }}>
          <span style={{ fontWeight: 600, fontSize: 14, color: PROTO.ink, whiteSpace: 'nowrap', flexShrink: 0 }}>{lang === 'zh' ? u.zh : u.name}</span>
          <span style={{ color: PROTO.faint, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>@{u.handle}</span>
          <span style={{ color: PROTO.faint, fontSize: 13, flexShrink: 0 }}>·</span>
          <span style={{ color: PROTO.faint, fontSize: 12, fontFamily: PROTO.mono, flexShrink: 0 }}>{post.t}</span>
          <div style={{ marginLeft: 'auto', color: PROTO.faint, flexShrink: 0 }}><IcMore size={16}/></div>
        </div>
        <div style={{ fontSize: 14.5, lineHeight: 1.42, color: PROTO.ink, textWrap: 'pretty', marginBottom: 8 }}>{body}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 320, marginTop: 4, color: PROTO.muted, fontSize: 12, fontFamily: PROTO.mono }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcReply size={14} weight={1.4}/><span>{post.stats.replies}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcRepost size={14} weight={1.4}/><span>{post.stats.reposts}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcHeart size={14} weight={1.4}/><span>{post.stats.likes}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcViews size={14} weight={1.4}/><span>{post.stats.views}</span></div>
          <IcShare size={14} weight={1.4}/>
        </div>
      </div>
    </div>
  )
}


export default function ScreenFeed({ lang, nav }) {
  const t = MESH_I18N[lang]
  return (
    <div style={{ background: PROTO.bg, height: '100%', overflow: 'auto', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 4, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(20px)', borderBottom: `0.5px solid ${PROTO.hair}`, paddingTop: 54 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px 0' }}>
          <PAvatar user={MESH_USERS.me} size={32} onClick={() => nav.push('profile', { userId: 'me' })} ariaLabel={lang === 'zh' ? '打开我的主页' : 'Open my profile'}/>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: PROTO.ink }}>
            <PMark size={18}/>
            <span style={{ fontWeight: 600, fontSize: 17, letterSpacing: '-0.02em' }}>Mesh</span>
          </div>
          <div style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: PROTO.muted }}>
            <IcSparkle size={20} weight={1.5}/>
          </div>
        </div>
        <div style={{ display: 'flex', marginTop: 16, fontFamily: PROTO.mono, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {[t.foryou, t.following2, t.graph].map((tab, i) => (
            <div key={tab} style={{
              flex: 1, textAlign: 'center', paddingBottom: 10, position: 'relative',
              color: i === 0 ? PROTO.ink : PROTO.faint, fontWeight: i === 0 ? 600 : 400,
            }}>
              {tab}
              {i === 0 && <div style={{ position: 'absolute', bottom: -1, left: '38%', right: '38%', height: 2, background: PROTO.ink }}/>}
            </div>
          ))}
        </div>
      </div>

      <div role="button" tabIndex={0} onClick={() => nav.push('profile', { userId: 'trump' })} onKeyDown={(event) => activateOnKey(event, () => nav.push('profile', { userId: 'trump' }))} style={{
        width: 'calc(100% - 32px)', margin: 16, background: PROTO.ink, color: '#fff', borderRadius: 14, padding: 16, position: 'relative', overflow: 'hidden', cursor: 'pointer', textAlign: 'left'
      }}>
        <div style={{ position: 'absolute', right: -10, top: 10, opacity: 0.22 }}>
          <svg width="160" height="80" viewBox="0 0 160 80">
            <path d="M5 60 C 30 20, 55 50, 80 40 S 130 15, 155 25" fill="none" stroke="#fff" strokeWidth="1"/>
            {[5,40,80,120,155].map((x, i) => <circle key={i} cx={x} cy={[60,42,40,30,25][i]} r={i === 0 || i === 4 ? 6 : 4} fill="#fff"/>)}
          </svg>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: PROTO.mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.7 }}>
          <IcGraph size={11}/>{lang === 'zh' ? '今日发现' : 'Mesh found'}
        </div>
        <div style={{ fontSize: 18, fontWeight: 600, marginTop: 6, letterSpacing: '-0.01em', lineHeight: 1.3, maxWidth: 240 }}>
          {lang === 'zh' ? '你距离 Donald J. Trump 仅 5 跳。' : 'You are only 5 hops from Donald J. Trump.'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 10, fontFamily: PROTO.mono, fontSize: 10, color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.85 }}>
          {lang === 'zh' ? '查看路径' : 'Show path'} <IcArrowR size={12} weight={1.8}/>
        </div>
      </div>

      {MESH_POSTS.map(p => <PPost key={p.id} post={p} lang={lang} nav={nav}/>)}
      <div style={{ height: 100 }}/>
      <PFab nav={nav}/>
      <PTabBar active="feed" lang={lang} nav={nav}/>
    </div>
  )
}
