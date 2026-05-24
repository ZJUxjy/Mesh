export const MESH_USERS = {
  me:       { handle: 'sarah.chen',     name: 'Sarah Chen',      zh: '陈萨拉',     initials: 'SC', tone: 1, role: 'Product designer',    loc: 'San Francisco' },
  hong:     { handle: 'hong.studio',    name: '林晓',            zh: '林晓',       initials: '林', tone: 2, role: 'Designer at OpenAI',   loc: 'San Francisco' },
  marcus:   { handle: 'marcusreed',     name: 'Marcus Reed',     zh: '马库斯',     initials: 'MR', tone: 3, role: 'PM, ex-Stripe',         loc: 'New York' },
  jenna:    { handle: 'jennapark',      name: 'Jenna Park',      zh: '珍娜·朴',    initials: 'JP', tone: 4, role: 'NYT staff writer',     loc: 'New York' },
  kessler:  { handle: 'd_kessler',      name: 'David Kessler',   zh: '凯斯勒',     initials: 'DK', tone: 5, role: 'PR, Edelman',           loc: 'Washington D.C.' },
  trump:    { handle: 'realDonaldT',    name: 'Donald J. Trump', zh: '特朗普',     initials: 'DT', tone: 6, role: '45th US President',    loc: 'Mar‑a‑Lago' },
  iris:     { handle: 'iris.zhao',      name: 'Iris Zhao',       zh: '赵颐睿',     initials: 'IZ', tone: 7, role: 'Researcher',            loc: 'Berlin' },
  ben:      { handle: 'benthemaker',    name: 'Ben Aldrich',     zh: '本·奥德里奇', initials: 'BA', tone: 2, role: 'Indie hacker',          loc: 'Lisbon' },
  yuki:     { handle: 'yuki.ux',        name: 'Yuki Tanaka',     zh: '田中由纪',    initials: 'YT', tone: 4, role: 'UX engineer',           loc: 'Tokyo' },
  liang:    { handle: 'liang.draws',    name: 'Liang',           zh: '梁',          initials: '梁', tone: 5, role: 'Illustrator',           loc: 'Shanghai' },
}

export const MESH_PATH = [
  { id: 'me',      edge: null,                                    tagsZh: [],                         tagsEn: [] },
  { id: 'hong',    edge: { zh: '设计圈共同好友 · 14位',           en: '14 mutual friends in design',  tagsZh: ['设计', 'SF', 'OpenAI'],     tagsEn: ['Design', 'SF', 'OpenAI'] } },
  { id: 'marcus',  edge: { zh: '同事 · ex-Stripe',                 en: 'Coworkers at ex-Stripe',       tagsZh: ['Stripe', '机器学习'],       tagsEn: ['Stripe', 'ML'] } },
  { id: 'jenna',   edge: { zh: 'NYU 校友 · 2017',                  en: 'NYU alumni · 2017',            tagsZh: ['NYU', '媒体'],              tagsEn: ['NYU', 'Media'] } },
  { id: 'kessler', edge: { zh: '采访来源 · 2020大选',              en: 'Source for 2020 campaign',     tagsZh: ['政治', '华盛顿'],           tagsEn: ['Politics', 'D.C.'] } },
  { id: 'trump',   edge: { zh: '公关顾问 · Mar‑a‑Lago',             en: 'PR advisor · Mar‑a‑Lago',      tagsZh: ['GOP', 'Mar‑a‑Lago'],        tagsEn: ['GOP', 'Mar‑a‑Lago'] } },
]

export const MESH_POSTS = [
  { id: 'p1', user: 'hong',   t: '4m',   zh: '今早走了一遍 Mesh 的人脉树。在我和 Sam Altman 之间居然只隔了 2 个人。这件事比 feed 上任何东西都让我兴奋。',
                                          en: 'Walked through the Mesh graph this morning. Two hops between me and Sam Altman — more thrilling than anything on Feed.',
                                          stats: { replies: 38, reposts: 142, likes: 1284, views: '24.1K' }, media: null },
  { id: 'p2', user: 'iris',   t: '22m',  zh: 'social graph 不该是黑箱。让每个人都看得见自己离一个世界中心有多近——这才是被 X 缺失的功能。',
                                          en: 'The social graph should never be a black box. Letting people see how close they are to any node — that\'s the missing feature.',
                                          stats: { replies: 19, reposts: 88, likes: 612, views: '11.2K' }, media: null },
  { id: 'p3', user: 'ben',    t: '1h',   zh: '已经放弃试着在 X 上找编辑了。Mesh 这种"显式中间人"的玩法，反倒让冷启动顺多了。',
                                          en: 'Given up cold-DMing editors on X. The "explicit broker" model on Mesh actually makes intros happen.',
                                          stats: { replies: 8,  reposts: 24, likes: 201, views: '4.8K' },  media: null },
  { id: 'p4', user: 'yuki',   t: '2h',   zh: 'mesh 的极简感很对——但我希望关系标签可以再多一层：不仅是「共同好友」，还有「共同读过」「共同去过」。',
                                          en: 'Love how minimal Mesh is — but I want richer edge labels. Not just "mutuals" but "co-read", "co-attended".',
                                          stats: { replies: 14, reposts: 31, likes: 480, views: '9.0K' }, media: null },
  { id: 'p5', user: 'marcus', t: '4h',   zh: '看完 Mesh 的产品演示。这玩意儿要是真做出来，LinkedIn 的午餐被吃了一半。',
                                          en: 'Sat through the Mesh demo. If they ship this for real, LinkedIn loses half its lunch.',
                                          stats: { replies: 53, reposts: 220, likes: 1894, views: '52.3K' }, media: 'chart' },
  { id: 'p6', user: 'liang',  t: '6h',   zh: '画了一张 Mesh 人脉树的视觉草图，做成了图。',
                                          en: 'Sketched a viz of the Mesh network. Posting the image.',
                                          stats: { replies: 11, reposts: 64, likes: 902, views: '18.7K' }, media: 'art' },
]

export const MESH_NOTIFS = [
  { kind: 'follow',   user: 'jenna',  zh: '关注了你',                       en: 'followed you',                            t: '2m' },
  { kind: 'path',     user: 'kessler',zh: '出现在你与 D. Trump 之间的路径上', en: 'appeared on your path to D. Trump',      t: '14m', highlight: true },
  { kind: 'reply',    user: 'iris',   zh: '回复了你的推文：「完全同意——」',  en: 'replied: "Completely agree —"',           t: '1h' },
  { kind: 'repost',   user: 'ben',    zh: '转发了你的推文',                  en: 'reposted you',                            t: '3h' },
  { kind: 'mention',  user: 'yuki',   zh: '在推文里 @ 了你',                  en: 'mentioned you in a post',                 t: '5h' },
  { kind: 'like',     user: 'liang',  zh: '喜欢了你的推文',                  en: 'liked your post',                         t: '1d' },
]

export const MESH_DMS = [
  { user: 'hong',    zh: '我帮你介绍给 Marcus 怎么样？',                  en: 'Want me to intro you to Marcus?',           t: '9:24',  unread: 2,  active: true },
  { user: 'iris',    zh: '看到了你画的那张图——可以聊聊吗？',              en: 'Saw the graph you drew — can we chat?',     t: '昨天',  unread: 0 },
  { user: 'ben',     zh: '稳了。下周三 11 点 SF 见？',                     en: 'Locked. SF, Wed 11am?',                     t: '昨天',  unread: 0 },
  { user: 'yuki',    zh: '你怎么看 Mesh 的 edge labels？',                 en: 'Thoughts on Mesh\'s edge labels?',          t: '周二',  unread: 1 },
  { user: 'liang',   zh: '哈哈',                                          en: 'lol',                                       t: '上周',  unread: 0 },
]

export const MESH_SEARCH_TRENDING = [
  { rank: 1, tag: '#人脉树',           en: '#NetworkTree',           posts: '12.4K posts' },
  { rank: 2, tag: 'Sam Altman',        en: 'Sam Altman',             posts: '8.9K posts'  },
  { rank: 3, tag: '设计周',             en: 'Design Week',            posts: '4.1K posts'  },
  { rank: 4, tag: '#5度分隔',           en: '#FiveDegrees',           posts: '2.7K posts'  },
  { rank: 5, tag: 'Mesh 上线',          en: 'Mesh launch',            posts: '1.8K posts'  },
]

export const MESH_I18N = {
  zh: {
    feed: '首页', network: '人脉树', search: '探索', notifs: '通知', dm: '私信',
    profile: '我', compose: '发推', searchPh: '搜索 Mesh',
    yourPath: '你与 TA 的路径',
    degrees: '度连接',
    showPath: '查看路径',
    requestIntro: '请求引荐',
    follow: '关注', following: '已关注', followingState: '关注中',
    mutual: '共同好友',
    trending: '热门',
    posts: '推文',
    replies: '回复', reposts: '转发', likes: '点赞', views: '浏览',
    sendMsg: '发消息',
    typeMsg: '写点什么……',
    placeholderCompose: '现在发生什么？',
    introNote: '让中间人帮你介绍',
    everything: '全部', mentions: '提到我', requests: '请求',
    foryou: '推荐', following2: '关注', graph: '图谱',
    today: '今天', yesterday: '昨天', earlier: '更早',
    pathFound: '找到路径',
    hops: '跳',
    common: '共同标签',
    sharedTags: '共同',
    via: '经由',
    fullName: '名称',
    bio: '简介',
    joined: '加入于',
    youFollow: '你关注 TA',
    knownThrough: '通过 TA 认识',
    networkDist: '人脉距离',
    avgPath: '平均路径',
    reach: '触及',
    people: '人',
    tweetBtn: '发布',
    publicReply: '公开回复',
    everyone: '所有人',
    addPhoto: '照片', poll: '投票', schedule: '定时', location: '位置',
  },
  en: {
    feed: 'Home', network: 'Network', search: 'Explore', notifs: 'Notifications', dm: 'Messages',
    profile: 'Profile', compose: 'Post', searchPh: 'Search Mesh',
    yourPath: 'Your path to them',
    degrees: 'degrees',
    showPath: 'Show path',
    requestIntro: 'Request intro',
    follow: 'Follow', following: 'Following', followingState: 'Following',
    mutual: 'Mutual',
    trending: 'Trending',
    posts: 'Posts',
    replies: 'Replies', reposts: 'Reposts', likes: 'Likes', views: 'Views',
    sendMsg: 'Message',
    typeMsg: 'Start a message',
    placeholderCompose: 'What\'s happening?',
    introNote: 'Ask a broker to introduce you',
    everything: 'All', mentions: 'Mentions', requests: 'Requests',
    foryou: 'For you', following2: 'Following', graph: 'Graph',
    today: 'Today', yesterday: 'Yesterday', earlier: 'Earlier',
    pathFound: 'Path found',
    hops: 'hops',
    common: 'Shared tags',
    sharedTags: 'Shared',
    via: 'via',
    fullName: 'Name',
    bio: 'Bio',
    joined: 'Joined',
    youFollow: 'You follow them',
    knownThrough: 'Known through',
    networkDist: 'Network distance',
    avgPath: 'Avg. path length',
    reach: 'Reach',
    people: 'people',
    tweetBtn: 'Post',
    publicReply: 'Anyone can reply',
    everyone: 'Everyone',
    addPhoto: 'Photo', poll: 'Poll', schedule: 'Schedule', location: 'Location',
  },
}

export const MESH_TONES_SPEC = ['#222', '#444', '#666', '#888', '#aaa', '#1f1f1f', '#2c2c2c', '#5a5a5a']
export const MESH_TONES_QUIET = ['#1a1a1a', '#2b3a2e', '#7a3b27', '#4a3a2a', '#5a4a3a', '#3a2a2a', '#6b4a3a', '#3a4a5a']

export const PRESET_TARGETS = {
  trump:  { id: 'trump',  pathIds: ['me','hong','marcus','jenna','kessler','trump'],
            edges: [
              { zh: '设计圈 · 14位共同好友',   en: '14 mutual friends · Design',  tags: ['Design','SF','OpenAI'] },
              { zh: '同事 · ex-Stripe',         en: 'Coworkers · ex-Stripe',       tags: ['Stripe','ML'] },
              { zh: 'NYU 校友 · 2017',          en: 'NYU alumni · 2017',           tags: ['NYU','Media'] },
              { zh: '采访来源 · 2020大选',      en: 'Source · 2020 race',          tags: ['Politics','D.C.'] },
              { zh: '公关 · Mar‑a‑Lago',         en: 'PR · Mar‑a‑Lago',             tags: ['GOP','Mar‑a‑Lago'] },
            ]},
  altman: { id: 'altman', pathIds: ['me','hong','altman'],
            edges: [
              { zh: '设计圈 · 14位共同好友',    en: '14 mutual friends · Design',  tags: ['Design','SF','OpenAI'] },
              { zh: 'OpenAI · 直接共事',         en: 'OpenAI · coworkers',          tags: ['OpenAI','SF'] },
            ]},
  swift:  { id: 'swift',  pathIds: ['me','iris','jenna','swift'],
            edges: [
              { zh: '研究合作 · 2024',           en: 'Research collab · 2024',      tags: ['Research','Berlin'] },
              { zh: 'NYT 文化版',                en: 'NYT Culture desk',            tags: ['NYU','Media'] },
              { zh: '采访对象 · Eras Tour',      en: 'Interview · Eras Tour',       tags: ['Music','Press'] },
            ]},
}

export const PRESET_USERS = {
  altman: { handle: 'sama',           name: 'Sam Altman',     zh: 'Sam Altman',  initials: 'SA', tone: 1, role: 'CEO, OpenAI',        loc: 'San Francisco' },
  swift:  { handle: 'taylorswift13',  name: 'Taylor Swift',   zh: '泰勒·斯威夫特', initials: 'TS', tone: 4, role: 'Singer-songwriter', loc: 'Nashville' },
}

export function getUser(id) {
  return MESH_USERS[id] || PRESET_USERS[id]
}

export const PROTO = {
  bg: '#ffffff',
  surface: '#ffffff',
  ink: '#0a0a0a',
  muted: '#666',
  faint: '#a0a0a0',
  hair: 'rgba(10,10,10,0.08)',
  hairStrong: 'rgba(10,10,10,0.14)',
  chip: 'rgba(10,10,10,0.04)',
  chipBorder: 'rgba(10,10,10,0.10)',
  accent: '#0a0a0a',
  highlight: '#fafafa',
  font: '"Geist", -apple-system, "Helvetica Neue", sans-serif',
  mono: '"Geist Mono", ui-monospace, monospace',
}
