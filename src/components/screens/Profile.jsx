import React from 'react'
import { MESH_USERS, MESH_TONES_SPEC, MESH_I18N, PROTO, PRESET_TARGETS, getUser } from '../../data/mesh-data'
import { IcArrowL, IcArrowR, IcMore, IcMail, IcCalendar, IcPin, IcVerified } from '../Icons'
import { PAvatar, PTabBar } from '../Shared'
import { PPost } from './Feed'

const bios = {
  trump:   { zh: '美国第 45 任总统。45 = 47。商业、政治、谈判。', en: '45th President of the United States. 45 = 47. Business, politics, dealmaking.' },
  altman:  { zh: 'OpenAI CEO。在思考下一步。',                       en: 'CEO @ OpenAI. Thinking about what\'s next.' },
  swift:   { zh: '13。新专辑制作中。',                                en: '13. Working on the next album.' },
  me:      { zh: '产品设计师 · 旧金山。在 Mesh 上找路径。',           en: 'Product designer in SF. Finding paths on Mesh.' },
  hong:    { zh: 'OpenAI 设计师。',                                    en: 'Designer at OpenAI.' },
  marcus:  { zh: '产品经理。',                                         en: 'PM, ex-Stripe. Building.' },
  jenna:   { zh: 'NYT 文化记者。',                                     en: 'NYT Culture writer. Stories about software.' },
  kessler: { zh: '公关。Edelman。',                                    en: 'PR at Edelman.' },
}

export default function ScreenProfile({ lang, nav, params }) {
  const t = MESH_I18N[lang]
  const userId = params?.userId || 'trump'
  const u = getUser(userId)
  const isSelf = userId === 'me'
  const [following, setFollowing] = React.useState(false)
  const presetEntry = Object.values(PRESET_TARGETS).find(p => p.id === userId)
  const hops = presetEntry ? presetEntry.pathIds.length - 1 : (userId === 'me' ? 0 : 1)

  return (
    <div style={{ background: PROTO.bg, height: '100%', overflow: 'auto', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 5, paddingTop: 54, paddingBottom: 10, paddingInline: 20, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(20px)', borderBottom: `0.5px solid ${PROTO.hair}`, display: 'flex', alignItems: 'center', gap: 14 }}>
        <button type="button" className="mesh-button-reset" onClick={nav.back} aria-label={lang === 'zh' ? '返回' : 'Go back'} style={{ cursor: 'pointer', padding: 4 }}><IcArrowL size={20}/></button>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '-0.01em' }}>{lang === 'zh' ? u.zh : u.name}</div>
          <div style={{ color: PROTO.muted, fontSize: 11, fontFamily: PROTO.mono }}>10.2K {t.posts}</div>
        </div>
        <IcMore size={20} stroke={PROTO.muted}/>
      </div>

      <div style={{ height: 110, background: '#fafafa', borderBottom: `0.5px solid ${PROTO.hair}`, position: 'relative', overflow: 'hidden' }}>
        <svg width="100%" height="100%" viewBox="0 0 400 110" preserveAspectRatio="none">
          {[...Array(40)].map((_, i) => {
            const x = (i * 113 + 30) % 400
            const y = (i * 37 + 10) % 110
            return <circle key={i} cx={x} cy={y} r={1.5} fill="#1a1a1a" opacity={0.3 + (i % 4) * 0.15}/>
          })}
          {[...Array(25)].map((_, i) => {
            const x1 = (i * 113 + 30) % 400
            const y1 = (i * 37 + 10) % 110
            const x2 = ((i+1) * 113 + 30) % 400
            const y2 = ((i+1) * 37 + 10) % 110
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1a1a1a" strokeWidth="0.4" opacity="0.2"/>
          })}
        </svg>
      </div>

      <div style={{ padding: '0 20px', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: -32 }}>
          <div style={{ width: 76, height: 76, borderRadius: 22, background: MESH_TONES_SPEC[u.tone % MESH_TONES_SPEC.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 600, fontSize: 32, letterSpacing: '-0.02em', boxShadow: `0 0 0 4px ${PROTO.bg}` }}>
            {u.initials}
          </div>
          {!isSelf && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
              <button type="button" className="mesh-button-reset" onClick={() => setFollowing(f => !f)} aria-pressed={following} style={{ height: 36, padding: '0 14px', background: following ? '#fff' : PROTO.ink, color: following ? PROTO.ink : '#fff', border: `0.5px solid ${PROTO.ink}`, borderRadius: 10, display: 'flex', alignItems: 'center', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>{following ? t.followingState : t.follow}</button>
              <button type="button" className="mesh-button-reset" onClick={() => nav.push('dmThread', { user: userId })} aria-label={lang === 'zh' ? '发私信' : 'Send message'} style={{ width: 36, height: 36, border: `0.5px solid ${PROTO.hairStrong}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><IcMail size={16}/></button>
            </div>
          )}
        </div>
        <div style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lang === 'zh' ? u.zh : u.name}</h1>
            {presetEntry && !isSelf && <span style={{ flexShrink: 0 }}><IcVerified size={18}/></span>}
          </div>
          <div style={{ color: PROTO.muted, fontSize: 14, marginTop: 2 }}>@{u.handle}</div>
          <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.45 }}>
            {lang === 'zh' ? (bios[userId]?.zh || '在 Mesh 上。') : (bios[userId]?.en || 'On Mesh.')}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 10, color: PROTO.muted, fontSize: 13, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcPin size={14} weight={1.4}/>{u.loc}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcCalendar size={14} weight={1.4}/>{lang === 'zh' ? '2024 年加入' : 'Joined 2024'}</div>
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 10, fontSize: 14 }}>
            <span><b style={{ fontWeight: 600 }}>{isSelf ? '482' : '87.4M'}</b> <span style={{ color: PROTO.muted }}>{lang === 'zh' ? '粉丝' : 'Followers'}</span></span>
            <span><b style={{ fontWeight: 600 }}>{isSelf ? '231' : '52'}</b> <span style={{ color: PROTO.muted }}>{lang === 'zh' ? '关注' : 'Following'}</span></span>
          </div>
        </div>

        {!isSelf && presetEntry && (
          <div style={{ marginTop: 18, marginBottom: 18, background: PROTO.ink, color: '#fff', borderRadius: 16, padding: 16, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -10, top: 8, opacity: 0.25 }}>
              <svg width="180" height="100" viewBox="0 0 180 100">
                <path d="M10 80 C 40 30, 60 60, 90 50 S 140 20, 170 30" fill="none" stroke="#fff" strokeWidth="1"/>
                {[10, 50, 90, 130, 170].map((x, i) => <circle key={i} cx={x} cy={[80,55,50,40,30][i]} r={i === 0 || i === 4 ? 6 : 4} fill="#fff"/>)}
              </svg>
            </div>
            <div style={{ fontFamily: PROTO.mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.6 }}>{t.networkDist}</div>
            <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1, marginTop: 8 }}>{hops}°</div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 6, maxWidth: 220, textWrap: 'pretty' }}>
              {lang === 'zh' ? `${hops} 个人，把你和 ${u.zh} 连在一起。` : `${hops} ${hops === 1 ? 'person stands' : 'people stand'} between you and ${u.name.split(' ')[0]}.`}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <button type="button" className="mesh-button-reset" onClick={() => nav.push('network', { target: userId })} style={{ flex: 1, background: '#fff', color: PROTO.ink, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>{t.showPath} <IcArrowR size={14} weight={2}/></button>
              <button type="button" className="mesh-button-reset" onClick={() => nav.push('dmThread', { user: presetEntry.pathIds[1], broker: true, target: userId })} style={{ height: 36, padding: '0 14px', border: '0.5px solid rgba(255,255,255,0.3)', borderRadius: 10, display: 'flex', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>{t.requestIntro}</button>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', borderBottom: `0.5px solid ${PROTO.hair}`, fontFamily: PROTO.mono, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {['Posts', 'Replies', 'Media', 'Likes'].map((tab, i) => (
            <div key={tab} style={{ flex: 1, textAlign: 'center', paddingBottom: 10, color: i === 0 ? PROTO.ink : PROTO.faint, fontWeight: i === 0 ? 600 : 400, position: 'relative' }}>
              {tab}
              {i === 0 && <div style={{ position: 'absolute', bottom: -1, left: '30%', right: '30%', height: 2, background: PROTO.ink }}/>}
            </div>
          ))}
        </div>
      </div>

      <PPost post={{ id: 'pp1', user: userId, t: '2h', zh: '今天和老朋友吃了饭。聊了未来。', en: 'Lunch with old friends. Talked about the future.', stats: { replies: 412, reposts: 980, likes: 12400, views: '480K' } }} lang={lang} nav={nav}/>
      <div style={{ height: 100 }}/>
      {isSelf ? <PTabBar active="myprofile" lang={lang} nav={nav}/> : <PTabBar active="" lang={lang} nav={nav}/>}
    </div>
  )
}
