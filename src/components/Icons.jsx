import React from 'react'

function MIcon({ d, size = 22, stroke = 'currentColor', fill = 'none', weight = 1.6, children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
      strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round">
      {d ? <path d={d}/> : children}
    </svg>
  )
}

export const IcHome    = (p) => <MIcon {...p}><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1v-9z"/></MIcon>
export const IcGraph   = (p) => <MIcon {...p}>
  <circle cx="5"  cy="5"  r="2"/>
  <circle cx="19" cy="5"  r="2"/>
  <circle cx="12" cy="12" r="2"/>
  <circle cx="5"  cy="19" r="2"/>
  <circle cx="19" cy="19" r="2"/>
  <path d="M6.5 6.5l4 4M17.5 6.5l-4 4M10.5 13.5l-4 4M13.5 13.5l4 4"/>
</MIcon>
export const IcSearch  = (p) => <MIcon {...p}><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></MIcon>
export const IcBell    = (p) => <MIcon {...p}><path d="M6 9a6 6 0 0 1 12 0v4l1.5 3H4.5L6 13V9z"/><path d="M10 19a2 2 0 0 0 4 0"/></MIcon>
export const IcMail    = (p) => <MIcon {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></MIcon>
export const IcUser    = (p) => <MIcon {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></MIcon>
export const IcPlus    = (p) => <MIcon {...p}><path d="M12 5v14M5 12h14"/></MIcon>
export const IcReply   = (p) => <MIcon {...p}><path d="M21 12a8 8 0 0 1-11.3 7.3L4 21l1.7-5.7A8 8 0 1 1 21 12z"/></MIcon>
export const IcRepost  = (p) => <MIcon {...p}><path d="M4 9V7a2 2 0 0 1 2-2h11M20 15v2a2 2 0 0 1-2 2H7"/><path d="M17 2l3 3-3 3M7 22l-3-3 3-3"/></MIcon>
export const IcHeart   = (p) => <MIcon {...p}><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></MIcon>
export const IcShare   = (p) => <MIcon {...p}><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></MIcon>
export const IcViews   = (p) => <MIcon {...p}><path d="M4 19V9M10 19V5M16 19v-8M22 19h-20"/></MIcon>
export const IcMore    = (p) => <MIcon {...p}><circle cx="5"  cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/></MIcon>
export const IcSettings= (p) => <MIcon {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 19.4 9c.2.4.5.7 1 .8H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></MIcon>
export const IcImage   = (p) => <MIcon {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5-9 9"/></MIcon>
export const IcCalendar= (p) => <MIcon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></MIcon>
export const IcPin     = (p) => <MIcon {...p}><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></MIcon>
export const IcChart   = (p) => <MIcon {...p}><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="6" cy="18" r="2"/><path d="M7.5 7.5l9 9M7.5 18h9"/></MIcon>
export const IcCheck   = (p) => <MIcon {...p}><path d="M4 12l5 5L20 6"/></MIcon>
export const IcArrowR  = (p) => <MIcon {...p}><path d="M5 12h14M13 6l6 6-6 6"/></MIcon>
export const IcArrowL  = (p) => <MIcon {...p}><path d="M19 12H5M11 6l-6 6 6 6"/></MIcon>
export const IcChevR   = (p) => <MIcon {...p}><path d="M9 5l7 7-7 7"/></MIcon>
export const IcGlobe   = (p) => <MIcon {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></MIcon>
export const IcSparkle = (p) => <MIcon {...p}><path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/></MIcon>
export const IcVerified= (p) => <svg width={p.size || 16} height={p.size || 16} viewBox="0 0 24 24" fill={p.fill || 'currentColor'}>
  <path d="M12 1.5l2.4 2.1 3.2-.3.8 3.1 3 1.2-1 3 1 3-3 1.2-.8 3.1-3.2-.3L12 19.6 9.6 17.5l-3.2.3-.8-3.1-3-1.2 1-3-1-3 3-1.2.8-3.1 3.2.3L12 1.5z"/>
  <path d="M8 12l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
