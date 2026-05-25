import React from 'react'
import { MESH_I18N, PROTO, getUser } from '../../data/mesh-data'
import { IcGraph, IcArrowL, IcArrowR, IcMore } from '../Icons'
import { PAvatar } from '../Shared'

function activateOnKey(event, action) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

export default function ScreenDMThread({ lang, nav, params, onToast }) {
  const t = MESH_I18N[lang]
  const otherId = params?.user || 'hong'
  const broker = params?.broker
  const target = params?.target ? getUser(params.target) : null
  const other = getUser(otherId)
  const [msgs, setMsgs] = React.useState(() => {
    if (broker && target) {
      return [
        { id: 'broker-1', from: 'them', text: lang === 'zh' ? '嗨，最近怎么样？' : 'Hey, how have you been?', t: '9:14' },
        { id: 'broker-2', from: 'me',   text: lang === 'zh' ? `挺好。突然想到一件事 — 你和 ${target.zh} 还熟吗？` : `Good! Hey — random ask: are you still close with ${target.name}?`, t: '9:22' },
        { id: 'broker-3', from: 'them', text: lang === 'zh' ? '嗯还行。怎么了？' : 'Reasonably, yeah. What\'s up?', t: '9:24' },
      ]
    }
    return [
      { id: 'default-1', from: 'them', text: lang === 'zh' ? '看到你在 Mesh 上的动态了，恭喜！' : 'Saw your Mesh post, congrats!', t: '9:20' },
      { id: 'default-2', from: 'me',   text: lang === 'zh' ? '谢谢！这工具真的挺神奇。' : 'Thanks! Tool is wild.', t: '9:22' },
    ]
  })
  const [input, setInput] = React.useState('')
  const replyTimer = React.useRef()

  React.useEffect(() => {
    return () => clearTimeout(replyTimer.current)
  }, [])

  const send = () => {
    if (!input.trim()) return
    setMsgs(m => [...m, { id: `me-${m.length}-${Date.now()}`, from: 'me', text: input, t: '9:31' }])
    setInput('')
    clearTimeout(replyTimer.current)
    replyTimer.current = setTimeout(() => {
      setMsgs(m => [...m, { id: `them-${m.length}-${Date.now()}`, from: 'them', text: lang === 'zh' ? '我帮你看看。给我两小时。' : 'Let me see what I can do. Give me a couple hours.', t: '9:32' }])
      onToast?.(lang === 'zh' ? '✓ 已发送引荐请求' : '✓ Intro request sent')
    }, 900)
  }

  return (
    <div style={{ background: PROTO.bg, height: '100%', color: PROTO.ink, fontFamily: PROTO.font, position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <div style={{ paddingTop: 54, paddingBottom: 10, paddingInline: 16, background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(20px)', borderBottom: `0.5px solid ${PROTO.hair}`, display: 'flex', alignItems: 'center', gap: 12, zIndex: 4 }}>
        <button type="button" className="mesh-button-reset" onClick={nav.back} aria-label={lang === 'zh' ? '返回' : 'Go back'} style={{ cursor: 'pointer', padding: 4 }}><IcArrowL size={20}/></button>
        <PAvatar user={other} size={36} onClick={() => nav.push('profile', { userId: otherId })} ariaLabel={lang === 'zh' ? `打开${other.zh}主页` : `Open ${other.name} profile`}/>
        <div role="button" tabIndex={0} style={{ flex: 1, minWidth: 0, cursor: 'pointer', textAlign: 'left' }} onClick={() => nav.push('profile', { userId: otherId })} onKeyDown={(event) => activateOnKey(event, () => nav.push('profile', { userId: otherId }))}>
          <div style={{ fontWeight: 600, fontSize: 15 }}>{lang === 'zh' ? other.zh : other.name}</div>
          <div style={{ color: PROTO.muted, fontSize: 11, fontFamily: PROTO.mono }}>@{other.handle}</div>
        </div>
        <IcMore size={20} stroke={PROTO.muted}/>
      </div>

      {broker && target && (
        <div style={{ padding: '10px 16px', background: PROTO.highlight, borderBottom: `0.5px solid ${PROTO.hair}`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <IcGraph size={14}/>
          <div style={{ flex: 1, fontSize: 12 }}>
            <div style={{ fontFamily: PROTO.mono, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: PROTO.muted, fontWeight: 600 }}>{lang === 'zh' ? '引荐请求' : 'Intro request'}</div>
            <div style={{ fontSize: 13, marginTop: 2 }}>{lang === 'zh' ? `让 ${other.zh} 帮你联系 ${target.zh}` : `Ask ${other.name.split(' ')[0]} to introduce you to ${target.name}`}</div>
          </div>
        </div>
      )}

      <div style={{ flex: 1, overflow: 'auto', padding: '16px 16px 8px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {msgs.map((m) => (
          <div key={m.id} style={{ display: 'flex', justifyContent: m.from === 'me' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '76%',
              background: m.from === 'me' ? PROTO.ink : '#f0f0f0',
              color: m.from === 'me' ? '#fff' : PROTO.ink,
              padding: '8px 12px',
              borderRadius: 18,
              fontSize: 14, lineHeight: 1.4,
              borderBottomRightRadius: m.from === 'me' ? 4 : 18,
              borderBottomLeftRadius: m.from === 'me' ? 18 : 4,
            }}>{m.text}</div>
          </div>
        ))}
      </div>

      {broker && target && msgs.length < 5 && (
        <div style={{ paddingInline: 16, paddingBottom: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontFamily: PROTO.mono, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: PROTO.muted }}>{lang === 'zh' ? '建议' : 'Suggested'}</div>
          {[
            lang === 'zh' ? `我在做 Mesh 这个产品，想和 ${target.zh} 聊 10 分钟，方便引荐吗？` : `Working on Mesh — would love 10 mins with ${target.name.split(' ')[0]}. Worth an intro?`,
            lang === 'zh' ? `想咨询 ${target.zh} 关于 X 的看法。` : `Wanted to pick ${target.name.split(' ')[0]}'s brain on X.`,
          ].map((s) => (
            <button type="button" className="mesh-button-reset" key={s} onClick={() => setInput(s)} style={{ padding: '8px 12px', background: '#fff', border: `0.5px solid ${PROTO.hairStrong}`, borderRadius: 14, fontSize: 13, color: PROTO.ink, cursor: 'pointer', textAlign: 'left' }}>
              {s}
            </button>
          ))}
        </div>
      )}

      <div style={{ borderTop: `0.5px solid ${PROTO.hair}`, padding: '10px 16px 30px', display: 'flex', alignItems: 'center', gap: 10, background: '#fff' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: PROTO.chip, border: `0.5px solid ${PROTO.chipBorder}`, borderRadius: 20, padding: '6px 12px' }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder={t.typeMsg}
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 14, fontFamily: PROTO.font, color: PROTO.ink }}/>
        </div>
        <button type="button" className="mesh-button-reset" onClick={send} disabled={!input.trim()} aria-label={lang === 'zh' ? '发送' : 'Send'} style={{ width: 38, height: 38, borderRadius: 19, background: input.trim() ? PROTO.ink : '#e0e0e0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'default', transition: 'background .15s' }}>
          <IcArrowR size={16} weight={2}/>
        </button>
      </div>
    </div>
  )
}
