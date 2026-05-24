# Mesh — 路线图 + Phase 0 设计

**日期：** 2026-05-24
**作者：** Sarah Chen + Claude
**状态：** Spec — 待 Phase 0 实施

---

## 0. 摘要

把 Mesh 从纯前端 React 原型推进到**邀请制 alpha → 公开 beta**（6 个月内、200–1000 用户）。

战略：**图优先**——把工程能量集中在「人脉图 + 引荐」这一核心差异化上；feed/DM/搜索/通知做"足够能用"的占位级别。

本文档：(1) 锁定的全局约束，(2) 6 个月路线图（6 个 Phase + v2 backlog），(3) **Phase 0 (Foundation) 的完整设计**——这是后续所有 Phase 的基础。

Phase 1–5 各自将有独立 spec，**不在本文档展开**。

---

## 1. 锁定的全局约束

| 维度 | 决定 |
|---|---|
| 团队 | 独立开发者 + AI 辅助 |
| 战略焦点 | 图优先（人脉图 + 引荐极致；其他屏幕仅"足够能用"） |
| 交付形态 | PWA（响应式 web + 可安装 + Web Push） |
| 冷启动 | 邀请制 alpha → beta；邀请本身 = 一条边；onboarding 时手动双向确认 |
| 时间表 | 6 个月内公开 beta（200–1000 用户） |
| 现状 | React + Vite 纯前端原型，9 个 mock 屏幕，硬编码数据 |

**这些约束不在本 spec 范围内重新讨论**——后续如需调整，先改本文档再连带改 Phase spec。

---

## 2. 6 个月路线图

### Phase 0 — Foundation｜替换 mock（3–4 周）

后端落地 + 真实身份 + 数据层抽象 + PWA 外壳。**本文档第 3 节深入设计。**

### Phase 1 — The Graph｜核心差异化（4–6 周）

- 边 schema（`user_a, user_b, edge_type, edge_metadata, confirmed_at`）+ 双向确认机制
- Onboarding 流程："你认识谁？" — 搜邀请人列表 + 关系类型勾选 + 等对方确认
- 路径计算（BFS over edges；热点路径缓存；最大跳数限制）
- Network 屏幕：渲染真实路径（替换硬编码 `PRESET_TARGETS`）
- 边标签 UI：共同好友、校友、同事、共同活动

### Phase 2 — Broker Workflow｜引荐（2–3 周）

- 「请求引荐」生成结构化 DM 线程（不是普通消息）
- 中间人专属 UI：accept / decline / forward
- 多跳引荐链状态追踪
- 引荐通知

### Phase 3 — Background Social｜"足够能用"（4–6 周）

- Posts CRUD + 时间倒序 feed（关注 + 图距加权简单算法）
- Profile bio/avatar/历史
- Follows（与图边分离：关注 = 订阅，边 = 关系）
- Notifications：图事件 + 回复 + 关注
- DM：纯文本 + Supabase Realtime
- Search：仅用户（Postgres 全文）

### Phase 4 — Beta-ready｜上线前必备（3–4 周）

- Web Push（VAPID + service worker）
- 图片上传（头像 + 推文，Supabase Storage）
- 举报 / 屏蔽 / admin 队列
- 隐私设置（私密档案、blocked 用户不出现在图中）
- 分析（PostHog 或 Plausible）
- 错误追踪（Sentry）
- 隐私政策 + ToS（律师审过的模板）

### Phase 5 — Beta launch & 迭代（持续）

- 落地页 + 邀请分发（每位 alpha 用户 5 张邀请券）
- 应用内反馈 + Discord
- 性能 / 扩展性观察

### 推到 v2（6 个月之后）

- 原生 iOS（Capacitor 外壳 + App Store）
- 算法排序、推荐 ranking
- 富媒体（视频、投票）、Quote/Repost
- 列表 / 群组
- 变现（Mesh Pro? sponsored intros?）
- 第三方 API
- 验证账号、k 度可见性控制等高级图特性

---

## 3. Phase 0 详细设计

### 3.1 架构总览

```
浏览器 (React)
   │
   ├── components/screens/*.tsx   ─ 只调 hooks，绝不直碰 Supabase
   │       │
   │       ▼
   ├── hooks/use*.ts              ─ 包 api，处理 loading/error 三态
   │       │
   │       ▼
   ├── lib/api/*.ts               ─ 业务函数；所有 Supabase 调用集中在此
   │       │
   │       ▼
   └── lib/supabase.ts            ─ 单例 client；env 配置；anon key
           │
           ▼
       Supabase (Postgres + Auth + RLS)
```

#### 模块边界（硬约束）

- Components 只允许调用 hooks，绝不 import `supabase` 或 `lib/api`
- Hooks 只允许调用 `lib/api` 和其他 hooks
- `lib/api` 是**唯一**允许调用 Supabase client 的层
- `service_role` key 绝不进客户端
- 所有 DB 访问必须依赖 RLS；不能绕过

#### 新增 / 修改的目录结构

```
src/
├── lib/
│   ├── supabase.ts             ← 单例 client
│   ├── api/
│   │   ├── result.ts           ─ Result<T,E> 模式
│   │   ├── errors.ts           ─ PG 错误 → 应用 code 映射 + i18n 文案
│   │   ├── auth.ts             ─ signInWithMagicLink, signOut, getSession
│   │   ├── users.ts            ─ getCurrentUserProfile, getProfileById, ...
│   │   └── invites.ts          ─ validateInviteToken, redeemInvite, ...
│   └── responsive.ts           ─ breakpoint 常量
├── hooks/
│   ├── useSession.ts
│   ├── useCurrentUser.ts
│   ├── useProfile.ts
│   ├── useInviteTokens.ts
│   ├── useBreakpoint.ts
│   └── useT.ts                 ─ 双语翻译
├── state/
│   ├── authStore.ts            ─ session + user，Zustand
│   └── uiStore.ts              ─ lang、toast、tweaksOpen、defaultLayout（Zustand persist）
├── app/
│   ├── AuthGate.tsx
│   ├── SignInScreen.tsx
│   ├── InviteRedeemScreen.tsx
│   ├── RootBoundary.tsx
│   ├── FatalErrorScreen.tsx
│   └── Shell.tsx               ─ 响应式 / debug frame 切换
├── components/
│   ├── DeviceFrame.tsx         ← IOSFrame 改名；?frame=ios 时才渲染
│   └── screens/...             ─ 重构：mock → hook
├── data/
│   └── mesh-data.ts            ← 降为 dev seed 源
└── main.tsx                    ─ authStore.init() + Router

supabase/
├── config.toml                 ─ supabase CLI 本地配置
├── migrations/
│   └── 20260524000000_phase0.sql
└── seed.sql                    ─ MESH_USERS → SQL，灌入本地 dev 库

public/
├── manifest.webmanifest        ─ vite-plugin-pwa 注入
└── icons/                      ─ 占位 192/512/maskable

.env.local                      ─ VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
.env.example                    ─ 提交到仓库
```

### 3.2 数据 Schema + RLS

#### Migration 前置

```sql
create extension if not exists pgcrypto with schema extensions;
```

#### `profiles`

```sql
create table public.profiles (
  id            uuid        primary key references auth.users(id) on delete cascade,
  handle        text        not null unique
                            check (handle ~ '^[a-z0-9_.]{3,30}$'),
  name          text        not null check (char_length(name) between 1 and 80),
  name_zh       text                  check (char_length(name_zh) <= 80),
  bio           text                  check (char_length(bio) <= 280),
  role          text                  check (char_length(role) <= 80),
  location      text                  check (char_length(location) <= 80),
  avatar_url    text,
  tone          smallint    not null default 1 check (tone between 1 and 8),
  invite_quota  smallint    not null default 5 check (invite_quota >= 0),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
-- 注：unique 约束已隐式建索引；handle 强制小写，无需 lower() 索引
```

#### `invite_tokens`

```sql
create table public.invite_tokens (
  token         text        primary key
                            check (token ~ '^[A-Z2-7]{16}$'),   -- Crockford base32
  inviter_id    uuid        not null references public.profiles(id) on delete cascade,
  inviter_note  text                  check (char_length(inviter_note) <= 200),
  redeemed_by   uuid                  references public.profiles(id),
  redeemed_at   timestamptz,
  expires_at    timestamptz not null default (now() + interval '30 days'),
  created_at    timestamptz not null default now(),
  constraint invite_tokens_redemption_consistent
    check ((redeemed_by is null) = (redeemed_at is null))
);

create index invite_tokens_inviter_idx        on public.invite_tokens (inviter_id);
create index invite_tokens_unredeemed_idx     on public.invite_tokens (inviter_id) where redeemed_by is null;
```

#### `updated_at` 自动更新 trigger

```sql
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();
```

#### Token 生成（真正的 Crockford base32）

```sql
create or replace function public.gen_invite_token() returns text
language plpgsql as $$
declare
  alphabet constant text := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; -- 32 字符
  bytes bytea := extensions.gen_random_bytes(16);
  result text := '';
  i int;
begin
  for i in 0..15 loop
    -- 256 / 32 = 8，完美均匀分布
    result := result || substr(alphabet, (get_byte(bytes, i) % 32) + 1, 1);
  end loop;
  return result;
end $$;
```

#### RLS 策略

```sql
alter table public.profiles      enable row level security;
alter table public.invite_tokens enable row level security;

create policy profiles_select_authenticated
  on public.profiles for select to authenticated using (true);

create policy profiles_update_own
  on public.profiles for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

create policy invites_select_own
  on public.invite_tokens for select to authenticated
  using (inviter_id = auth.uid());

-- profiles 与 invite_tokens 的 INSERT/UPDATE/DELETE 均不开放给 client；走 RPC
```

#### 关键 RPC

```sql
-- 1) 邀请兑换 + 档案创建（原子）
create or replace function public.redeem_invite(
  p_token   text,
  p_handle  text,
  p_name    text,
  p_name_zh text default null
) returns public.profiles
language plpgsql
security definer
set search_path = public
as $$
declare
  v_token public.invite_tokens;
  v_profile public.profiles;
  v_token_text text := upper(trim(p_token));
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;

  if exists (select 1 from profiles where id = auth.uid()) then
    raise exception 'profile_already_exists';
  end if;

  select * into v_token from invite_tokens where token = v_token_text for update;
  if v_token is null then raise exception 'invalid_token'; end if;
  if v_token.redeemed_by is not null then raise exception 'token_already_used'; end if;
  if v_token.expires_at < now() then raise exception 'token_expired'; end if;

  insert into profiles (id, handle, name, name_zh)
       values (auth.uid(), lower(trim(p_handle)), p_name, p_name_zh)
       returning * into v_profile;

  update invite_tokens
     set redeemed_by = auth.uid(), redeemed_at = now()
   where token = v_token_text;

  return v_profile;
end $$;

revoke all on function public.redeem_invite from public;
grant execute on function public.redeem_invite to authenticated;

-- 2) 生成邀请令牌（扣配额）
create or replace function public.generate_invite_token(p_note text default null)
returns public.invite_tokens
language plpgsql
security definer
set search_path = public
as $$
declare
  v_quota smallint;
  v_row public.invite_tokens;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;

  select invite_quota into v_quota from profiles where id = auth.uid() for update;
  if v_quota is null then raise exception 'profile_required'; end if;
  if v_quota <= 0 then raise exception 'no_quota_left'; end if;

  insert into invite_tokens (token, inviter_id, inviter_note)
       values (public.gen_invite_token(), auth.uid(), p_note)
       returning * into v_row;

  update profiles set invite_quota = invite_quota - 1 where id = auth.uid();
  return v_row;
end $$;

revoke all on function public.generate_invite_token from public;
grant execute on function public.generate_invite_token to authenticated;

-- 3) 匿名验证邀请 token（兑换前）
create or replace function public.validate_invite_token(p_token text)
returns table (valid boolean, reason text)
language plpgsql
security definer
set search_path = public
as $$
declare
  t public.invite_tokens;
  v_token_text text := upper(trim(p_token));
begin
  select * into t from invite_tokens where token = v_token_text;
  if t is null then return query select false, 'invalid'; return; end if;
  if t.redeemed_by is not null then return query select false, 'used'; return; end if;
  if t.expires_at < now() then return query select false, 'expired'; return; end if;
  return query select true, null::text;
end $$;

revoke all on function public.validate_invite_token from public;
grant execute on function public.validate_invite_token to anon, authenticated;
```

#### Bootstrap（第一只鸡）

通过 Supabase Dashboard SQL Editor 用 `service_role` 一次性执行：

```sql
-- 1) 通过 Auth UI 用你自己的邮箱注册，得到 auth.users.id (uuid)
-- 2) 手动建 founder profile
insert into profiles (id, handle, name, invite_quota)
  values ('<your-uuid>', 'sarah.chen', 'Sarah Chen', 50);

-- 3) 种 10 张 token
insert into invite_tokens (token, inviter_id)
  select public.gen_invite_token(), '<your-uuid>'
  from generate_series(1, 10);
```

### 3.3 认证 + 邀请流程

#### 用户状态机

```
[访客]
  │ 进入 /invite/:token 或 /sign-in
  │ 输入邮箱 → 发送 magic link
  ▼
[等待邮件]
  │ 点击链接 → /auth/callback 处理 session
  ▼
[已登录、无 profile]                  ← AuthGate 拦截
  │ /setup 填 handle + name + 提交
  │ → RPC redeem_invite(...)
  ▼
[已登录、有 profile]                  ← 正常使用
```

#### 关键决定

| 决定 | 选择 | 理由 |
|---|---|---|
| Token 入口 | **URL path `/invite/:token`** | 可分享、邮件邀请直接带、清晰 |
| Token 持久 | URL query 传递到 `/setup?token=...` | 不存 sessionStorage |
| 认证方式 | magic link 唯一 | Supabase 内建，零基建；OAuth 推 v1.5 |
| 兑换前验 | 调 `validate_invite_token` | 避免白注册 + 即时反馈 |
| AuthGate 状态 | `loading` / `no_session` / `session_no_profile` / `ready` | banned 推 Phase 4 |

#### 路由表（Phase 0 引入 react-router-dom v6）

| 路径 | 用途 |
|---|---|
| `/invite/:token` | SignIn 屏，token 预填，立即调 `validate_invite_token` |
| `/auth/callback` | 处理 magic link 回调；按状态跳 `/setup` 或 `/` |
| `/setup` | InviteRedeemScreen；从 `?token=` query 读 token |
| `/sign-in` | 通用 SignIn（无 token 入口） |
| `/feed`、`/network`、`/search`、`/notifs`、`/dms`、`/me` | 6 个 tab 顶层 |
| `/` | 已登录 → `/feed`；未登录 → `/sign-in` |

推到对应 Phase：`/u/:handle`、`/p/:postId`、`/path/:fromId/:toId`。

#### 错误文案矩阵（双语）

| RPC 错误 code | EN | ZH |
|---|---|---|
| `invalid_token` | Invite code not recognized. | 邀请码无效 |
| `token_already_used` | This invite has already been used. | 该邀请码已被使用 |
| `token_expired` | This invite has expired. | 该邀请码已过期 |
| `profile_already_exists` | You already have a profile. Refresh the page. | 你已注册档案，请刷新页面 |
| `not_authenticated` | Session expired. Sign in again. | 登录已过期，请重新登录 |
| `unique_violation`（handle） | Handle is taken. Try another. | 该用户名已被占用 |
| `no_quota_left` | No invites left. | 邀请配额已用完 |
| `network` | Can't reach the server. | 无法连接服务器 |
| `unknown` | Something went wrong. Try again. | 出错了，请重试 |

### 3.4 前端数据层

#### TypeScript 全量迁移

Phase 0 一并把 `.jsx` → `.tsx`，`tsconfig.json` `strict: true`。

#### Result 模式

```typescript
// lib/api/result.ts
export type Ok<T>  = { ok: true;  data: T }
export type Err<E> = { ok: false; error: E }
export type Result<T, E = ApiError> = Ok<T> | Err<E>

export type ApiError = {
  code: string          // 'invalid_token' | 'unique_violation' | 'network' | ...
  message: string       // 原始 debug 消息，不展示给用户
}
```

#### `lib/api/*` 业务函数（签名）

```typescript
// lib/api/auth.ts
export async function signInWithMagicLink(
  email: string,
  inviteToken?: string,
): Promise<Result<void>>
export async function signOut(): Promise<Result<void>>
export async function getSession(): Promise<Session | null>

// lib/api/invites.ts
export async function validateInviteToken(token: string)
  : Promise<Result<{ valid: boolean; reason?: 'invalid'|'used'|'expired' }>>
export async function redeemInvite(args: {
  token: string; handle: string; name: string; name_zh?: string
}): Promise<Result<Profile>>
export async function generateInviteToken(note?: string): Promise<Result<InviteToken>>
export async function listMyInvites(): Promise<Result<InviteToken[]>>

// lib/api/users.ts
export async function getCurrentUserProfile(): Promise<Result<Profile | null>>
export async function getProfileById(id: string): Promise<Result<Profile | null>>
export async function getProfileByHandle(handle: string): Promise<Result<Profile | null>>
export async function updateMyProfile(patch: Partial<ProfileUpdate>): Promise<Result<Profile>>
export async function isHandleAvailable(handle: string): Promise<Result<boolean>>
```

#### Hook 约定

```typescript
type HookState<T> =
  | { status: 'loading'; data: undefined; error: undefined }
  | { status: 'success'; data: T;          error: undefined }
  | { status: 'error';   data: undefined; error: ApiError }
```

每个屏幕**强制三态分支**：

```tsx
const { status, data, error } = useCurrentUser()
if (status === 'loading') return <ScreenSkeleton />
if (status === 'error')   return <ScreenError error={error} />
return <ScreenContent profile={data!} />
```

#### 不做缓存

Phase 0 直接 fetch + `useEffect`，不引入 TanStack Query。代价：列表页同 id 重复请求。Phase 3 视实际情况引入。

### 3.5 响应式 + PWA

#### 容器布局

```jsx
<div className="app-shell">              {/* full viewport, center */}
  <div className="app-frame">             {/* max-width: 440px, 100dvh */}
    <main className="app-screen"><Routes/></main>
    <BottomTabBar />
  </div>
</div>
```

```css
.app-shell  { min-height: 100dvh; display: flex; justify-content: center;
              background: #f5f4ef; }
.app-frame  { width: 100%; max-width: 440px; min-height: 100dvh;
              display: flex; flex-direction: column; background: #fff; }
@media (min-width: 600px) {
  .app-shell { padding: 24px; }
  .app-frame { min-height: calc(100dvh - 48px); border-radius: 24px; overflow: hidden;
               box-shadow: 0 0 0 1px rgba(0,0,0,.04); }
}
```

- 用 `100dvh` 不用 `100vh`（iOS Safari 地址栏伸缩）
- `padding-bottom: env(safe-area-inset-bottom)` 给底部 tab 让出 home indicator
- `<meta viewport-fit="cover">` 必须在 index.html

#### Breakpoints

```typescript
// lib/responsive.ts
export const BP = { mobile: 0, tablet: 600, desktop: 1024 } as const
// hooks/useBreakpoint.ts → 'mobile' | 'tablet' | 'desktop'
```

#### Debug Frame 切换

```tsx
const isFrameMode = useSearchParam('frame') === 'ios'
return isFrameMode ? <IOSFrameShell>{children}</IOSFrameShell>
                   : <ResponsiveShell>{children}</ResponsiveShell>
```

`Tweaks` 面板 + 顶部"Try these flows"提示**只在 `?frame=ios` 显示**；生产 URL 看不到。

#### PWA

`vite-plugin-pwa` 配置：

```typescript
VitePWA({
  registerType: 'autoUpdate',
  manifest: {
    name: 'Mesh', short_name: 'Mesh',
    description: 'See your path to anyone.',
    theme_color: '#0a0a0a', background_color: '#f5f4ef',
    display: 'standalone', orientation: 'portrait',
    start_url: '/', scope: '/',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512',
        type: 'image/png', purpose: 'maskable' },
    ],
  },
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
    runtimeCaching: [
      { urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*$/,
        handler: 'CacheFirst',
        options: { cacheName: 'google-fonts',
                   expiration: { maxEntries: 10, maxAgeSeconds: 31536000 } } },
    ],
  },
})
```

- **不做完整离线**：app shell 缓存让用户进入应用看到外壳；API 请求失败时顶部 sticky 黄色 "You're offline" 横幅
- **不主动弹 install prompt**：访问超过 3 次后在 `/me` 加一个低调 "Install Mesh" 按钮
- **图标**：实施时生成占位（黑底白字 "M"），上线前替换为正式图标

### 3.6 错误处理 + 测试

#### 错误分层

| 层 | 处理 |
|---|---|
| JS 运行时 | `RootBoundary` → `FatalErrorScreen` + console.error |
| 网络 | `lib/api/*` 捕获 → `Result { error: { code: 'network' } }` |
| 业务已知 | `mapPgError()` → 已知 code → `errorMessage(code, lang)` |
| 业务未知 | `code: 'unknown'`，UI 文案泛化 "出错了"，控制台打全文 |
| 认证过期 | `onAuthStateChange('SIGNED_OUT')` → 清 store → `/sign-in` |
| 离线 | `navigator.onLine === false` → 黄色 sticky 横幅 + 写按钮 disable |

#### Toast vs Inline 约定

- **Toast**：副作用失败但可重试（如生成 invite token 失败）
- **Inline 表单错误**：输入校验（handle 占用、token 无效）
- **整屏 ErrorState**：数据 hook `status === 'error'`
- **整屏 FatalErrorScreen**：ErrorBoundary 命中

#### 写操作 double-submit 防护

每个写按钮：`submitting` state + `disabled` + spinner + `try/finally`。不抽 lib。

#### 测试栈

- **Vitest** — runner
- **React Testing Library** — 极少用
- **Playwright** — E2E
- **Supabase CLI** — 本地实例（`supabase start`），不 mock

#### 必测

1. **邀请兑换 E2E（Playwright）** — happy path + invalid/expired/used token
2. **`lib/api/*` 集成测试（Vitest）** — 直接打本地 Supabase，覆盖 RPC + Result 映射
3. **RLS 策略测试** — 越权访问被拦

#### 不测

- 单个 UI 组件渲染快照（Phase 0 UI 还在改）
- 纯函数 hook（`useT`、`useBreakpoint`）
- AuthGate 状态机（E2E 已覆盖）
- 视觉回归

#### CI

沿用当前仓库的 `package-lock.json`，使用 npm scripts。GitHub Actions 一个 workflow：`npm ci → npm run typecheck → npm run lint → supabase start → npm run test:api → npm run test:e2e → npm run build`。无 pre-commit hook。

### 3.7 验收标准

#### Demoable 行为（17 条）

1. `/` → 访客重定向到 `/sign-in`
2. `/invite/<valid>` → SignIn 屏，token 预填，显示 "Invite valid"
3. `/invite/<invalid>` → inline 红字 "Invite code not recognized"
4. 输入邮箱 → 邮件 ≤1 分钟到达
5. 点链接 → `/auth/callback` → 跳 `/setup?token=...`
6. 填 handle + name → 创建 profile + 标记 token → 跳 `/feed`
7. Handle 冲突 → 实时 debounce 校验 + 提交时再验
8. `/me` 显示刚填的 name/handle
9. `/me` 显示剩余 invite quota
10. 点 "Generate invite" → 拿到 token + 可复制 `/invite/XXX` 链接
11. Quota 用尽 → "No invites left"
12. 登出 → AuthGate 拦回 `/sign-in`
13. PWA 安装：Chrome 桌面 + iOS Safari "添加到主屏幕" 正常
14. 离线：拔网 → 黄色横幅 + 写按钮 disable
15. `/me` 上有 EN/中文切换（生产可见）
16. 双语：所有错误 + UI 文案两种语言正确
17. `?frame=ios` 模式：iPhone 框 + Tweaks 恢复，数据走真后端

#### 非功能性

| 指标 | 目标 |
|---|---|
| TypeScript | 全量迁移，`tsc --noEmit` 零错误 |
| Lint | `eslint .` 零错误 |
| 测试 | E2E ≥4 + API 集成 ≥10 + RLS ≥3 全绿 |
| Lighthouse PWA | ≥ 90 |
| Lighthouse Performance | ≥ 80（mobile, slow 4G） |
| Lighthouse Accessibility | ≥ 90 |
| Bundle 主 chunk | ≤ 200KB gzipped |
| 冷启 LCP | ≤ 2s（fast 3G simulate） |
| 安全 | 无 `service_role` 进客户端；所有 RPC 走 RLS / definer |

#### 屏幕迁移范围

**Phase 0 真正迁移到真数据的只有 3 个屏幕：**

- `/sign-in`（新）
- `/setup`（新）
- `/me`（从 mock profile → 真 profile + invite 管理）

**其余 5 个 tab（Feed/Network/Search/Notifs/DMs）维持 mock 占位**——它们的真实数据在 Phase 1+ 引入。Phase 0 验收只要它们能渲染、不崩、tab 切换正常即可。

#### Definition of Done 清单

- [ ] Supabase 项目（本地 + production 两环境）
- [ ] `supabase/migrations/0001_phase0.sql` 完成，本地 `supabase db reset` 通过
- [ ] `supabase/seed.sql` 把 `MESH_USERS` 转 SQL
- [ ] Founder bootstrap SQL 在 README 中文档化
- [ ] `.jsx → .tsx` 全量迁移，`tsconfig.json` `strict: true`
- [ ] `lib/supabase.ts`、`lib/api/*`、`lib/api/errors.ts`
- [ ] `hooks/*` 全部
- [ ] `state/authStore.ts`、`state/uiStore.ts`
- [ ] `app/AuthGate.tsx`、`SignInScreen.tsx`、`InviteRedeemScreen.tsx`、`RootBoundary.tsx`、`FatalErrorScreen.tsx`、`Shell.tsx`
- [ ] react-router v6 接入，路由表 8 条全工作
- [ ] `IOSFrame` → `DeviceFrame`，`?frame=ios` 切换正常
- [ ] 3 个屏幕（`/sign-in`、`/setup`、`/me`）迁移完成；其余 5 个 tab 维持 mock 但能正常渲染
- [ ] PWA manifest + 占位 icons + service worker
- [ ] 双语：`MESH_I18N` 覆盖 Phase 0 新增文案
- [ ] `package.json` scripts 覆盖 `typecheck`、`lint`、`test:api`、`test:e2e`
- [ ] 测试 + CI 绿
- [ ] README + `.env.example`
- [ ] `.gitignore` 增加 `.env.local`、`supabase/.branches/`、`supabase/.temp/`

#### 明确不在 Phase 0

- ❌ 真实社交图（Phase 1）
- ❌ 引荐 workflow（Phase 2）
- ❌ Posts/Feed/DM 真实数据（Phase 3）
- ❌ 推送通知、图片上传、举报、分析、Sentry（Phase 4）
- ❌ OAuth、夜间模式（v1.5）
- ❌ 算法 feed、原生 iOS（v2）

---

## 4. Follow-ups（spec 之外的待办）

| 标签 | 描述 | 处理 Phase |
|---|---|---|
| `FOLLOW-UP: P1` | 加 `invite_tokens` 匿名 SELECT policy，让兑换者能查"who invited me"（onboarding UX 需要） | Phase 1 |
| `FOLLOW-UP: P3` | 列表页同 id 重复请求问题，视实际引入 TanStack Query | Phase 3 |
| `FOLLOW-UP: P4` | 极简 admin 后台（禁号 / 看 quota / 看 token） | Phase 4 |
| `FOLLOW-UP: P4` | RootBoundary 接 Sentry | Phase 4 |
| `FOLLOW-UP: v1.5` | OAuth (Google/Apple) | v1.5 |
| `FOLLOW-UP: v1.5` | 过期未用 token 配额退还策略 | v1.5 |
| `KNOWN-DEBT` | Magic link 故障时无 password 逃生通道 | 可接受 |
