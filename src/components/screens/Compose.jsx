import React from 'react'
import { MESH_USERS, MESH_I18N, PROTO } from '../../data/mesh-data'
import { IcGraph, IcGlobe, IcImage, IcChart, IcCalendar, IcPin } from '../Icons'
import { PAvatar } from '../Shared'
import InteractiveNetwork from '../InteractiveNetwork'

export default function ScreenCompose({ lang, nav, onToast }) {
  const t = MESH_I18N[lang]
  const [text, setText] = React.useState(lang === 'zh'
    ? '在 Mesh 上发现：我和 @realDonaldT 之间居然只隔 5 个人。'
    : 'Discovered on Mesh: @realDonaldT is only 5 hops away from me.')
  const [attachGraph, setAttachGraph] = React.useState(true)
  const count = 280 - text.length

  return (
    <div style={{ background: PROTO.bg, height: '100%', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative' }}>
      <div style={{ paddingTop: 54, paddingBottom: 12, paddingInline: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `0.5px solid ${PROTO.hair}` }}>
        <button type="button" className="mesh-button-reset" onClick={nav.back} style={{ fontSize: 14, fontFamily: PROTO.mono, color: PROTO.muted, textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer' }}>{lang === 'zh' ? '取消' : 'Cancel'}</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: PROTO.muted, fontSize: 12, fontFamily: PROTO.mono }}>
          <IcGraph size={12}/>{lang === 'zh' ? '草稿' : 'Draft'}
        </div>
        <button type="button" className="mesh-button-reset" onClick={() => { onToast(lang === 'zh' ? '✓ 已发布' : '✓ Posted'); nav.replace('feed') }} style={{ height: 32, padding: '0 14px', background: PROTO.ink, color: '#fff', borderRadius: 8, display: 'flex', alignItems: 'center', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>{t.tweetBtn}</button>
      </div>

      <div style={{ padding: '14px 20px 6px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <PAvatar user={MESH_USERS.me} size={40}/>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, height: 26, padding: '0 10px', borderRadius: 6, border: `0.5px solid ${PROTO.hairStrong}`, fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>
          <IcGlobe size={12} weight={1.5}/>
          {t.everyone}
        </div>
      </div>

      <div style={{ padding: '8px 20px 0', paddingLeft: 72 }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
          style={{
            width: '100%', minHeight: 100, border: 'none', outline: 'none',
            background: 'transparent', resize: 'none',
            fontSize: 18, lineHeight: 1.45, letterSpacing: '-0.005em',
            fontFamily: PROTO.font, color: PROTO.ink,
          }}/>

        {attachGraph && (
          <div style={{ marginTop: 16, border: `0.5px solid ${PROTO.hairStrong}`, borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
            <div style={{ background: '#fafafa', padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `0.5px solid ${PROTO.hair}`, fontFamily: PROTO.mono, fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: PROTO.muted }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <IcGraph size={11}/>
                {lang === 'zh' ? '人脉路径 · 你 → 特朗普' : 'Path · You → D. Trump'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>5 {t.hops}</span>
                <button type="button" className="mesh-button-reset" onClick={() => setAttachGraph(false)} aria-label={lang === 'zh' ? '移除路径附件' : 'Remove path attachment'} style={{ cursor: 'pointer', color: PROTO.ink, fontSize: 14, lineHeight: 1 }}>×</button>
              </div>
            </div>
            <div style={{ height: 140, position: 'relative' }}>
              <InteractiveNetwork width={310} height={140} layout="curve" target="trump" lang={lang} theme="spec"/>
            </div>
          </div>
        )}
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, paddingBlock: 10, paddingInline: 20, borderTop: `0.5px solid ${PROTO.hair}`, display: 'flex', alignItems: 'center', gap: 18, color: PROTO.muted, background: '#fff' }}>
        <IcImage size={18} weight={1.5}/>
        <IcChart size={18} weight={1.5}/>
        <button type="button" className="mesh-button-reset" onClick={() => setAttachGraph(g => !g)} aria-pressed={attachGraph} aria-label={lang === 'zh' ? '切换路径附件' : 'Toggle path attachment'} style={{ cursor: 'pointer', color: attachGraph ? PROTO.ink : PROTO.muted }}><IcGraph size={18} weight={1.5}/></button>
        <IcCalendar size={18} weight={1.5}/>
        <IcPin size={18} weight={1.5}/>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontFamily: PROTO.mono, fontSize: 11, color: count < 20 ? '#e0245e' : PROTO.ink }}>
          <span>{count}</span>
          <svg width="16" height="16" viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="7" fill="none" stroke={PROTO.hair} strokeWidth="1.5"/>
            <circle cx="8" cy="8" r="7" fill="none" stroke={count < 20 ? '#e0245e' : PROTO.ink} strokeWidth="1.5"
              strokeDasharray="44" strokeDashoffset={44 * count / 280} transform="rotate(-90 8 8)"/>
          </svg>
        </div>
      </div>
    </div>
  )
}
