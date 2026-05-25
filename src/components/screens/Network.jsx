import React from 'react'
import { MESH_I18N, PROTO, PRESET_TARGETS, getUser } from '../../data/mesh-data'
import { IcSearch, IcArrowR, IcVerified } from '../Icons'
import { PAvatar, PTabBar } from '../Shared'
import InteractiveNetwork from '../InteractiveNetwork'

const LAYOUT_LABELS = {
  en: { curve: 'Curve', radial: 'Radial', orbital: 'Orbital', stair: 'Stair' },
  zh: { curve: '曲线', radial: '放射', orbital: '轨道', stair: '阶梯' },
}

const TARGET_OPTIONS = [
  { id: 'trump',  hops: 5 },
  { id: 'altman', hops: 2 },
  { id: 'swift',  hops: 3 },
]

export default function ScreenNetwork({ lang, nav, params, defaultLayout = 'curve' }) {
  const t = MESH_I18N[lang]
  const [layout, setLayout] = React.useState(defaultLayout)
  const [target, setTarget] = React.useState(params?.target || 'trump')
  const [selectedNode, setSelectedNode] = React.useState(null)
  const preset = PRESET_TARGETS[target]
  const targetUser = getUser(target)
  const selectedUser = selectedNode ? getUser(selectedNode) : null
  const selectedIdx = selectedNode ? preset.pathIds.indexOf(selectedNode) : -1
  const searchTime = React.useMemo(() => (Math.random() * 0.5 + 0.2).toFixed(2), [target])

  return (
    <div style={{ background: PROTO.bg, height: '100%', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
        paddingTop: 54, paddingBottom: 10, paddingInline: 16,
        background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(20px)',
        borderBottom: `0.5px solid ${PROTO.hair}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div>
            <div style={{ fontFamily: PROTO.mono, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: PROTO.muted }}>{t.network}</div>
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 2 }}>
              {lang === 'zh' ? `你 → ${targetUser.zh}` : `You → ${targetUser.name}`}
            </div>
          </div>
          <button type="button" className="mesh-button-reset" onClick={() => nav.push('search')} aria-label={lang === 'zh' ? '搜索' : 'Search'} style={{ width: 36, height: 36, borderRadius: 10, border: `0.5px solid ${PROTO.hairStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: PROTO.muted, cursor: 'pointer' }}>
            <IcSearch size={16}/>
          </button>
        </div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 8, overflow: 'auto', paddingBottom: 2 }}>
          {TARGET_OPTIONS.map(opt => {
            const u = getUser(opt.id)
            const active = target === opt.id
            return (
              <button type="button" className="mesh-button-reset" key={opt.id} onClick={() => { setTarget(opt.id); setSelectedNode(null) }} aria-pressed={active} style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px',
                background: active ? PROTO.ink : PROTO.chip, color: active ? '#fff' : PROTO.ink,
                border: `0.5px solid ${active ? PROTO.ink : PROTO.chipBorder}`, borderRadius: 16,
                fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', cursor: 'pointer',
              }}>
                <span>{lang === 'zh' ? u.zh : u.name.split(' ')[0]}</span>
                <span style={{ fontFamily: PROTO.mono, fontSize: 10, opacity: 0.7 }}>{opt.hops}°</span>
              </button>
            )
          })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: PROTO.mono, fontSize: 10, letterSpacing: '0.08em' }}>
          <span style={{ background: PROTO.ink, color: '#fff', padding: '3px 7px', borderRadius: 4, textTransform: 'uppercase', fontWeight: 600 }}>{preset.pathIds.length - 1} {t.hops}</span>
          <span style={{ color: PROTO.muted, textTransform: 'uppercase' }}>{t.pathFound} · {searchTime}s</span>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 158, bottom: selectedNode ? 280 : 188, left: 0, right: 0, transition: 'bottom .25s' }}>
        <InteractiveNetwork
          width={390}
          height={460}
          layout={layout}
          target={target}
          lang={lang}
          theme="spec"
          onNodeTap={(id) => setSelectedNode(id === selectedNode ? null : id)}
        />
      </div>

      <div style={{
        position: 'absolute', bottom: selectedNode ? 290 : 100, left: 16, right: 16, transition: 'bottom .25s',
        display: 'flex', background: '#fff', border: `0.5px solid ${PROTO.hairStrong}`, borderRadius: 10, overflow: 'hidden',
        zIndex: 20, boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
      }}>
        {Object.keys(LAYOUT_LABELS.en).map((l, i, arr) => (
          <button type="button" className="mesh-button-reset" key={l} onClick={() => setLayout(l)} aria-pressed={layout === l} style={{
            flex: 1, padding: '8px 0', textAlign: 'center',
            background: layout === l ? PROTO.ink : 'transparent', color: layout === l ? '#fff' : PROTO.ink,
            borderRight: i < arr.length - 1 ? `0.5px solid ${PROTO.hair}` : 'none',
            fontFamily: PROTO.mono, fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase',
            fontWeight: layout === l ? 600 : 400, cursor: 'pointer',
          }}>
            {LAYOUT_LABELS[lang][l]}
          </button>
        ))}
      </div>

      {selectedNode && (
        <div style={{
          position: 'absolute', bottom: 84, left: 12, right: 12, zIndex: 30,
          background: '#fff', border: `0.5px solid ${PROTO.hairStrong}`, borderRadius: 16,
          padding: 16, boxShadow: '0 12px 32px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.04)',
          animation: 'sheetSlide .25s ease-out',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <PAvatar user={selectedUser} size={42}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{lang === 'zh' ? selectedUser.zh : selectedUser.name}</span>
                {(selectedNode === 'trump' || selectedNode === 'altman' || selectedNode === 'swift') && <IcVerified size={12}/>}
              </div>
              <div style={{ color: PROTO.muted, fontSize: 12 }}>@{selectedUser.handle} · {selectedUser.role}</div>
            </div>
            <button type="button" className="mesh-button-reset" onClick={() => setSelectedNode(null)} aria-label={lang === 'zh' ? '关闭' : 'Close'} style={{ color: PROTO.muted, fontSize: 18, cursor: 'pointer', padding: 4 }}>×</button>
          </div>
          {selectedIdx > 0 && selectedIdx < preset.pathIds.length - 1 && (
            <>
              <div style={{ marginTop: 12, fontFamily: PROTO.mono, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: PROTO.muted, marginBottom: 6 }}>
                {lang === 'zh' ? '认识你 经由' : 'Connected via'}
              </div>
              <div style={{ fontSize: 13, color: PROTO.ink, lineHeight: 1.4 }}>
                {lang === 'zh' ? preset.edges[selectedIdx - 1].zh : preset.edges[selectedIdx - 1].en}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
                {preset.edges[selectedIdx - 1].tags.map(tg => (
                  <div key={tg} style={{ fontFamily: PROTO.mono, fontSize: 9, padding: '2px 7px', background: PROTO.chip, border: `0.5px solid ${PROTO.chipBorder}`, borderRadius: 3, letterSpacing: '0.04em' }}>{tg}</div>
                ))}
              </div>
            </>
          )}
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <button type="button" className="mesh-button-reset" onClick={() => nav.push('profile', { userId: selectedNode })} style={{ flex: 1, height: 36, borderRadius: 10, border: `0.5px solid ${PROTO.hairStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500, fontSize: 13, cursor: 'pointer' }}>
              {lang === 'zh' ? '查看资料' : 'View profile'}
            </button>
            {selectedIdx > 0 && selectedIdx < preset.pathIds.length - 1 && (
              <button type="button" className="mesh-button-reset" onClick={() => nav.push('dmThread', { user: selectedNode, broker: true })} style={{ flex: 1, background: PROTO.ink, color: '#fff', height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
                {t.requestIntro} <IcArrowR size={12} weight={2}/>
              </button>
            )}
          </div>
        </div>
      )}

      <PTabBar active="network" lang={lang} nav={nav}/>
    </div>
  )
}
