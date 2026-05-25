import React from 'react'
import { MESH_USERS, MESH_POSTS, MESH_I18N, PROTO, getUser } from '../../data/mesh-data'
import { IcArrowL, IcReply, IcRepost, IcHeart, IcViews, IcShare } from '../Icons'
import { PAvatar, PTabBar } from '../Shared'
import { PPost } from './Feed'

function activateOnKey(event, action) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

export default function ScreenPostDetail({ lang, nav, params }) {
  const t = MESH_I18N[lang]
  const post = MESH_POSTS.find(p => p.id === params?.postId) || MESH_POSTS[0]
  const u = getUser(post.user)
  const [liked, setLiked] = React.useState(false)
  const [reposted, setReposted] = React.useState(false)
  const [following, setFollowing] = React.useState(false)

  return (
    <div style={{ background: PROTO.bg, height: '100%', overflow: 'auto', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 5, paddingTop: 54, paddingBottom: 12, paddingInline: 20, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(20px)', borderBottom: `0.5px solid ${PROTO.hair}`, display: 'flex', alignItems: 'center', gap: 14 }}>
        <button type="button" className="mesh-button-reset" onClick={nav.back} aria-label={lang === 'zh' ? '返回' : 'Go back'} style={{ cursor: 'pointer', padding: 4 }}><IcArrowL size={20}/></button>
        <div style={{ fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em' }}>{t.posts}</div>
      </div>

      <div style={{ padding: '20px 20px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PAvatar user={u} size={44} onClick={() => nav.push('profile', { userId: post.user })} ariaLabel={lang === 'zh' ? `打开${u.zh}主页` : `Open ${u.name} profile`}/>
          <div role="button" tabIndex={0} style={{ flex: 1, cursor: 'pointer', textAlign: 'left' }} onClick={() => nav.push('profile', { userId: post.user })} onKeyDown={(event) => activateOnKey(event, () => nav.push('profile', { userId: post.user }))}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{lang === 'zh' ? u.zh : u.name}</div>
            <div style={{ color: PROTO.muted, fontSize: 13 }}>@{u.handle}</div>
          </div>
          <button type="button" className="mesh-button-reset" onClick={() => setFollowing(f => !f)} aria-pressed={following} style={{ height: 30, padding: '0 12px', background: following ? '#fff' : PROTO.ink, color: following ? PROTO.ink : '#fff', border: `0.5px solid ${PROTO.ink}`, borderRadius: 8, display: 'flex', alignItems: 'center', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>{following ? t.followingState : t.follow}</button>
        </div>
        <div style={{ fontSize: 18, lineHeight: 1.45, marginTop: 14, letterSpacing: '-0.005em', textWrap: 'pretty' }}>{lang === 'zh' ? post.zh : post.en}</div>
        <div style={{ color: PROTO.muted, fontSize: 12, fontFamily: PROTO.mono, marginTop: 14, letterSpacing: '0.02em' }}>
          11:24 · 22 MAY 2026 · <span style={{ color: PROTO.ink, fontWeight: 600 }}>{post.stats.views}</span> {t.views}
        </div>
      </div>

      <div style={{ borderTop: `0.5px solid ${PROTO.hair}`, borderBottom: `0.5px solid ${PROTO.hair}`, padding: '12px 20px', display: 'flex', gap: 24, fontSize: 13 }}>
        <span><b>{post.stats.reposts + (reposted ? 1 : 0)}</b> <span style={{ color: PROTO.muted }}>{t.reposts}</span></span>
        <span><b>{post.stats.likes + (liked ? 1 : 0)}</b> <span style={{ color: PROTO.muted }}>{t.likes}</span></span>
        <span><b>1.2K</b> <span style={{ color: PROTO.muted }}>{t.replies}</span></span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '14px 20px', borderBottom: `0.5px solid ${PROTO.hair}` }}>
        <button type="button" className="mesh-button-reset" aria-label={lang === 'zh' ? '回复' : 'Reply'} style={{ color: PROTO.muted, cursor: 'pointer' }}><IcReply size={20} weight={1.4}/></button>
        <button type="button" className="mesh-button-reset" onClick={() => setReposted(r => !r)} aria-pressed={reposted} aria-label={lang === 'zh' ? '转发' : 'Repost'} style={{ color: reposted ? '#22a06b' : PROTO.muted, cursor: 'pointer' }}><IcRepost size={20} weight={1.4}/></button>
        <button type="button" className="mesh-button-reset" onClick={() => setLiked(l => !l)} aria-pressed={liked} aria-label={lang === 'zh' ? '点赞' : 'Like'} style={{ color: liked ? '#e0245e' : PROTO.muted, cursor: 'pointer' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill={liked ? '#e0245e' : 'none'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>
          </svg>
        </button>
        <button type="button" className="mesh-button-reset" aria-label={lang === 'zh' ? '浏览量' : 'Views'} style={{ color: PROTO.muted, cursor: 'pointer' }}><IcViews size={20} weight={1.4}/></button>
        <button type="button" className="mesh-button-reset" aria-label={lang === 'zh' ? '分享' : 'Share'} style={{ color: PROTO.muted, cursor: 'pointer' }}><IcShare size={20} weight={1.4}/></button>
      </div>

      <div style={{ padding: '14px 20px', display: 'flex', gap: 12, alignItems: 'center', borderBottom: `0.5px solid ${PROTO.hair}` }}>
        <PAvatar user={MESH_USERS.me} size={36}/>
        <div style={{ flex: 1, color: PROTO.muted, fontSize: 14 }}>{lang === 'zh' ? '回复 ' : 'Reply to '}@{u.handle}</div>
        <div style={{ height: 30, padding: '0 14px', background: '#eaeaea', color: '#a0a0a0', borderRadius: 8, display: 'flex', alignItems: 'center', fontSize: 12, fontWeight: 600 }}>{lang === 'zh' ? '回复' : 'Reply'}</div>
      </div>

      {[MESH_POSTS[1], MESH_POSTS[3]].map(rep => <PPost key={rep.id} post={rep} lang={lang} nav={nav}/>)}
      <div style={{ height: 100 }}/>
      <PTabBar active="" lang={lang} nav={nav}/>
    </div>
  )
}
