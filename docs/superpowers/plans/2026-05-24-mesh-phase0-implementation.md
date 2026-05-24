# Mesh Phase 0 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Phase 0 foundation: Supabase auth, invite-only profile creation, real `/me` profile and invite management, responsive PWA shell, TypeScript, tests, and docs.

**Architecture:** Keep Supabase access isolated in `src/lib/api/*`, expose React data through hooks, and keep screen components free of direct Supabase imports. Use real routes for auth and top-level tabs while preserving existing mock detail flows with a temporary legacy navigation adapter.

**Tech Stack:** React 18, Vite 5, TypeScript strict mode, Supabase JS, React Router v6, Zustand, vite-plugin-pwa, Vitest, Playwright, Supabase CLI.

---

## File Structure

Create or modify these files.

**Tooling and config**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `vite.config.js` → `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `eslint.config.js`
- Create: `.prettierrc`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Modify: `.gitignore`

**Supabase**
- Create: `supabase/config.toml`
- Create: `supabase/migrations/20260524000000_phase0.sql`
- Create: `supabase/seed.sql`
- Create: `.env.example`

**Types and API**
- Create: `src/types/database.ts`
- Create: `src/types/domain.ts`
- Create: `src/lib/supabase.ts`
- Create: `src/lib/api/result.ts`
- Create: `src/lib/api/errors.ts`
- Create: `src/lib/api/mappers.ts`
- Create: `src/lib/api/auth.ts`
- Create: `src/lib/api/users.ts`
- Create: `src/lib/api/invites.ts`
- Create: `src/lib/responsive.ts`

**State and hooks**
- Create: `src/state/authStore.ts`
- Create: `src/state/uiStore.ts`
- Create: `src/hooks/useSession.ts`
- Create: `src/hooks/useCurrentUser.ts`
- Create: `src/hooks/useProfile.ts`
- Create: `src/hooks/useInviteTokens.ts`
- Create: `src/hooks/useBreakpoint.ts`
- Create: `src/hooks/useT.ts`

**App shell and screens**
- Modify: `src/main.jsx` → `src/main.tsx`
- Modify: `src/App.jsx` → `src/App.tsx`
- Modify: `src/data/mesh-data.js` → `src/data/mesh-data.ts`
- Modify: `src/components/IOSFrame.jsx` → `src/components/DeviceFrame.tsx`
- Modify: `src/components/Icons.jsx` → `src/components/Icons.tsx`
- Modify: `src/components/InteractiveNetwork.jsx` → `src/components/InteractiveNetwork.tsx`
- Modify: `src/components/Shared.jsx` → `src/components/Shared.tsx`
- Modify: `src/components/screens/*.jsx` → `src/components/screens/*.tsx`
- Create: `src/app/AuthGate.tsx`
- Create: `src/app/SignInScreen.tsx`
- Create: `src/app/InviteRedeemScreen.tsx`
- Create: `src/app/RootBoundary.tsx`
- Create: `src/app/FatalErrorScreen.tsx`
- Create: `src/app/Shell.tsx`
- Create: `src/app/legacyNav.ts`
- Create: `src/app/routes.tsx`

**PWA assets**
- Create: `public/icons/icon-192.png`
- Create: `public/icons/icon-512.png`
- Create: `public/icons/icon-maskable-512.png`
- Create: `public/apple-touch-icon.png`
- Create: `public/favicon.ico`
- Create: `scripts/generate-icons.mjs`
- Modify: `index.html`

**Tests**
- Create: `tests/api/invites.test.ts`
- Create: `tests/api/users.test.ts`
- Create: `tests/api/rls.test.ts`
- Create: `tests/e2e/invite-flow.spec.ts`
- Create: `tests/helpers/supabaseAdmin.ts`
- Create: `tests/helpers/seed.ts`
- Create: `tests/helpers/mailbox.ts`

**Docs**
- Create or modify: `README.md`

---

### Task 1: Tooling, Dependencies, and TypeScript Baseline

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `eslint.config.js`
- Create: `.prettierrc`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Modify: `.gitignore`

- [ ] **Step 1: Install dependencies**

Run:

```bash
npm install @supabase/supabase-js react-router-dom zustand vite-plugin-pwa
npm install -D typescript @types/react @types/react-dom eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-react-hooks prettier vitest @testing-library/react @testing-library/jest-dom jsdom playwright @playwright/test sharp
```

Expected: `package.json` and `package-lock.json` include the new dependencies.

- [ ] **Step 2: Update npm scripts**

Modify `package.json` scripts to:

```json
{
  "dev": "vite",
  "build": "tsc --noEmit && vite build",
  "preview": "vite preview",
  "typecheck": "tsc --noEmit",
  "lint": "eslint .",
  "test": "vitest run",
  "test:api": "vitest run tests/api",
  "test:e2e": "playwright test"
}
```

- [ ] **Step 3: Add TypeScript config**

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "types": ["vite/client", "vitest/globals", "@testing-library/jest-dom"]
  },
  "include": ["src", "tests", "vite.config.ts", "vitest.config.ts", "playwright.config.ts"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

Create `tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts", "vitest.config.ts", "playwright.config.ts"]
}
```

- [ ] **Step 4: Add lint and test config**

Create `eslint.config.js`:

```javascript
import tseslint from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import reactHooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['dist', 'node_modules', 'coverage', 'src/types/database.ts'] },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
      'react-hooks': reactHooks,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
]
```

Create `.prettierrc`:

```json
{
  "singleQuote": true,
  "semi": false,
  "printWidth": 100
}
```

Create `vitest.config.ts`:

```typescript
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: [],
    testTimeout: 30000,
  },
})
```

Create `playwright.config.ts`:

```typescript
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60000,
  expect: { timeout: 10000 },
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: true,
  },
})
```

- [ ] **Step 5: Update `.gitignore`**

Ensure `.gitignore` includes:

```gitignore
node_modules
dist
dist-ssr
*.local
.env
.env.local
.env.*.local
supabase/.branches/
supabase/.temp/
test-results/
playwright-report/
coverage/
.DS_Store
```

- [ ] **Step 6: Verify install and scripts**

Run:

```bash
npm run lint
```

Expected: FAIL until files are migrated to TypeScript, with parser/file extension errors acceptable at this step.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json tsconfig.json tsconfig.node.json eslint.config.js .prettierrc vitest.config.ts playwright.config.ts .gitignore
git commit -m "chore: add phase 0 tooling"
```

---

### Task 2: Supabase Migration, Seed, and Environment Contract

**Files:**
- Create: `supabase/config.toml`
- Create: `supabase/migrations/20260524000000_phase0.sql`
- Create: `supabase/seed.sql`
- Create: `.env.example`
- Modify: `README.md`
- Test: `tests/api/invites.test.ts`

- [ ] **Step 1: Create Supabase config**

Create `supabase/config.toml`:

```toml
project_id = "mesh-local"

[api]
enabled = true
port = 54321
schemas = ["public", "graphql_public"]
extra_search_path = ["public", "extensions"]
max_rows = 1000

[db]
port = 54322
shadow_port = 54320
major_version = 15

[studio]
enabled = true
port = 54323

[inbucket]
enabled = true
port = 54324
smtp_port = 54325
pop3_port = 54326

[auth]
enabled = true
site_url = "http://localhost:5173"
additional_redirect_urls = ["http://localhost:5173/auth/callback"]
jwt_expiry = 3600
enable_refresh_token_rotation = true
refresh_token_reuse_interval = 10

[auth.email]
enable_signup = true
double_confirm_changes = true
enable_confirmations = false
```

- [ ] **Step 2: Write migration**

Create `supabase/migrations/20260524000000_phase0.sql` with the SQL from the spec, including:

```sql
create extension if not exists pgcrypto with schema extensions;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  handle text not null unique check (handle ~ '^[a-z0-9_.]{3,30}$'),
  name text not null check (char_length(name) between 1 and 80),
  name_zh text check (char_length(name_zh) <= 80),
  bio text check (char_length(bio) <= 280),
  role text check (char_length(role) <= 80),
  location text check (char_length(location) <= 80),
  avatar_url text,
  tone smallint not null default 1 check (tone between 1 and 8),
  invite_quota smallint not null default 5 check (invite_quota >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.invite_tokens (
  token text primary key check (token ~ '^[A-Z2-7]{16}$'),
  inviter_id uuid not null references public.profiles(id) on delete cascade,
  inviter_note text check (char_length(inviter_note) <= 200),
  redeemed_by uuid references public.profiles(id),
  redeemed_at timestamptz,
  expires_at timestamptz not null default (now() + interval '30 days'),
  created_at timestamptz not null default now(),
  constraint invite_tokens_redemption_consistent
    check ((redeemed_by is null) = (redeemed_at is null))
);

create index invite_tokens_inviter_idx on public.invite_tokens (inviter_id);
create index invite_tokens_unredeemed_idx on public.invite_tokens (inviter_id) where redeemed_by is null;

create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create or replace function public.gen_invite_token() returns text
language plpgsql as $$
declare
  alphabet constant text := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  bytes bytea := extensions.gen_random_bytes(16);
  result text := '';
  i int;
begin
  for i in 0..15 loop
    result := result || substr(alphabet, (get_byte(bytes, i) % 32) + 1, 1);
  end loop;
  return result;
end $$;

alter table public.profiles enable row level security;
alter table public.invite_tokens enable row level security;

create policy profiles_select_authenticated
  on public.profiles for select to authenticated using (true);

create policy profiles_update_own
  on public.profiles for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

create policy invites_select_own
  on public.invite_tokens for select to authenticated
  using (inviter_id = auth.uid());

create or replace function public.redeem_invite(
  p_token text,
  p_handle text,
  p_name text,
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

create or replace function public.generate_invite_token(p_note text default null)
returns public.invite_tokens
language plpgsql
security definer
set search_path = public
as $$
declare
  v_quota smallint;
  v_row public.invite_tokens;
  v_attempts int := 0;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;

  select invite_quota into v_quota from profiles where id = auth.uid() for update;
  if v_quota is null then raise exception 'profile_required'; end if;
  if v_quota <= 0 then raise exception 'no_quota_left'; end if;

  loop
    begin
      insert into invite_tokens (token, inviter_id, inviter_note)
           values (public.gen_invite_token(), auth.uid(), p_note)
           returning * into v_row;
      exit;
    exception when unique_violation then
      v_attempts := v_attempts + 1;
      if v_attempts >= 5 then raise exception 'token_generation_failed'; end if;
    end;
  end loop;

  update profiles set invite_quota = invite_quota - 1 where id = auth.uid();
  return v_row;
end $$;

revoke all on function public.generate_invite_token from public;
grant execute on function public.generate_invite_token to authenticated;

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

- [ ] **Step 3: Write local seed**

Create `supabase/seed.sql`:

```sql
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data
) values
  ('00000000-0000-0000-0000-000000000000', '11111111-1111-4111-8111-111111111111', 'authenticated', 'authenticated', 'founder@mesh.local', crypt('password', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{}'),
  ('00000000-0000-0000-0000-000000000000', '22222222-2222-4222-8222-222222222222', 'authenticated', 'authenticated', 'hong@mesh.local', crypt('password', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{}');

insert into public.profiles (id, handle, name, name_zh, bio, role, location, tone, invite_quota)
values
  ('11111111-1111-4111-8111-111111111111', 'sarah.chen', 'Sarah Chen', '陈萨拉', 'Founder profile for local development.', 'Product designer', 'San Francisco', 1, 50),
  ('22222222-2222-4222-8222-222222222222', 'hong.studio', '林晓', '林晓', 'Fixture profile for local development.', 'Designer at OpenAI', 'San Francisco', 2, 5);

insert into public.invite_tokens (token, inviter_id, inviter_note, expires_at)
values
  ('ABCDEFGH23456789', '11111111-1111-4111-8111-111111111111', 'Local happy-path token', now() + interval '30 days'),
  ('EXPIREDGH2345678', '11111111-1111-4111-8111-111111111111', 'Local expired token', now() - interval '1 day'),
  ('USEDABCD23456789', '11111111-1111-4111-8111-111111111111', 'Local used token', now() + interval '30 days');

update public.invite_tokens
   set redeemed_by = '22222222-2222-4222-8222-222222222222',
       redeemed_at = now()
 where token = 'USEDABCD23456789';
```

- [ ] **Step 4: Create env example**

Create `.env.example`:

```bash
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=replace-with-local-anon-key
SUPABASE_INBUCKET_URL=http://127.0.0.1:54324
```

- [ ] **Step 5: Verify Supabase reset**

Run:

```bash
supabase start
supabase db reset
```

Expected: local Supabase starts; `profiles` has 2 rows; `invite_tokens` has 3 rows.

- [ ] **Step 6: Commit**

```bash
git add supabase/config.toml supabase/migrations/20260524000000_phase0.sql supabase/seed.sql .env.example
git commit -m "feat: add phase 0 supabase schema"
```

---

### Task 3: TypeScript Migration of Existing Prototype

**Files:**
- Rename: `src/main.jsx` → `src/main.tsx`
- Rename: `src/App.jsx` → `src/App.tsx`
- Rename: all `src/components/**/*.jsx` → `.tsx`
- Rename: `src/data/mesh-data.js` → `src/data/mesh-data.ts`
- Modify: `index.html`
- Modify: imports from `IOSFrame` to `DeviceFrame`

- [ ] **Step 1: Rename files**

Run:

```bash
git mv src/main.jsx src/main.tsx
git mv src/App.jsx src/App.tsx
git mv src/data/mesh-data.js src/data/mesh-data.ts
git mv src/components/IOSFrame.jsx src/components/DeviceFrame.tsx
git mv src/components/Icons.jsx src/components/Icons.tsx
git mv src/components/InteractiveNetwork.jsx src/components/InteractiveNetwork.tsx
git mv src/components/Shared.jsx src/components/Shared.tsx
for f in src/components/screens/*.jsx; do git mv "$f" "${f%.jsx}.tsx"; done
git mv vite.config.js vite.config.ts
```

- [ ] **Step 2: Update `index.html` entry and viewport**

Modify `index.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#0a0a0a" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<script type="module" src="/src/main.tsx"></script>
```

- [ ] **Step 3: Add minimal shared prop types**

Overwrite or extend `src/types/domain.ts` so it includes these initial migration types:

```typescript
export type Lang = 'en' | 'zh'
export type LayoutMode = 'curve' | 'radial' | 'orbital' | 'stair'
export type LegacyScreen =
  | 'feed'
  | 'search'
  | 'network'
  | 'notifs'
  | 'dms'
  | 'myprofile'
  | 'profile'
  | 'postDetail'
  | 'compose'
  | 'dmThread'

export type LegacyNavEntry = {
  screen: LegacyScreen
  userId?: string
  postId?: string
  target?: string
  user?: string
  broker?: boolean
}

export type LegacyNav = {
  current: LegacyNavEntry
  push: (screen: LegacyScreen, params?: Omit<LegacyNavEntry, 'screen'>) => void
  go: (screen: LegacyScreen, params?: Omit<LegacyNavEntry, 'screen'>) => void
  replace: (screen: LegacyScreen, params?: Omit<LegacyNavEntry, 'screen'>) => void
  back: () => void
}

export type LegacyScreenProps = {
  lang: Lang
  nav: LegacyNav
  params?: LegacyNavEntry
  onToast?: (message: string) => void
}
```

- [ ] **Step 4: Fix imports**

Replace imports:

```typescript
import { IOSDevice, IOSStatusBar } from './components/IOSFrame'
```

with:

```typescript
import { IOSDevice, IOSStatusBar } from './components/DeviceFrame'
```

Update every `../../data/mesh-data` import to keep the same path without extension. TypeScript resolves `.ts`.

- [ ] **Step 5: Type existing components minimally**

Annotate existing screen components with `LegacyScreenProps`. Example for `src/components/screens/Feed.tsx`:

```typescript
import type { LegacyScreenProps } from '../../types/domain'

export default function ScreenFeed({ lang, nav }: LegacyScreenProps) {
  return <div data-screen="feed" />
}
```

For screens that use `params`, include it:

```typescript
export default function ScreenDMThread({ lang, nav, params, onToast }: LegacyScreenProps) {
  void nav
  void params
  void onToast
  return <div data-screen="dm-thread">{lang === 'zh' ? '私信' : 'Messages'}</div>
}
```

Use these snippets to establish the prop signatures, then move the current JSX returned by each component into the typed function body without changing its visible behavior.

- [ ] **Step 6: Run typecheck**

Run:

```bash
npm run typecheck
```

Expected: FAIL only on specific implicit types from existing components. Fix by adding explicit prop and state types, not by using `any` or `// @ts-ignore`.

- [ ] **Step 7: Run typecheck again**

Run:

```bash
npm run typecheck
```

Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add src index.html vite.config.ts
git commit -m "chore: migrate prototype to typescript"
```

---

### Task 4: Domain Types, Supabase Client, Result, Errors, and Mappers

**Files:**
- Create: `src/types/database.ts`
- Modify: `src/types/domain.ts`
- Create: `src/lib/supabase.ts`
- Create: `src/lib/api/result.ts`
- Create: `src/lib/api/errors.ts`
- Create: `src/lib/api/mappers.ts`
- Test: `tests/api/users.test.ts`

- [ ] **Step 1: Generate database types**

Run after `supabase start`:

```bash
supabase gen types typescript --local > src/types/database.ts
```

Expected: `src/types/database.ts` contains `public.Tables.profiles` and `public.Tables.invite_tokens`.

- [ ] **Step 2: Complete domain types**

Ensure `src/types/domain.ts` includes:

```typescript
export type Lang = 'en' | 'zh'
export type LayoutMode = 'curve' | 'radial' | 'orbital' | 'stair'

export type Profile = {
  id: string
  handle: string
  name: string
  nameZh: string | null
  bio: string | null
  role: string | null
  location: string | null
  avatarUrl: string | null
  tone: number
  inviteQuota: number
  createdAt: string
  updatedAt: string
}

export type ProfileUpdate = Pick<
  Profile,
  'name' | 'nameZh' | 'bio' | 'role' | 'location' | 'avatarUrl' | 'tone'
>

export type InviteToken = {
  token: string
  inviterId: string
  inviterNote: string | null
  redeemedBy: string | null
  redeemedAt: string | null
  expiresAt: string
  createdAt: string
}
```

- [ ] **Step 3: Create Supabase client**

Create `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/database'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY')
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)
```

- [ ] **Step 4: Create Result and error utilities**

Create `src/lib/api/result.ts`:

```typescript
export type ApiError = {
  code: string
  message: string
}

export type Ok<T> = { ok: true; data: T }
export type Err<E = ApiError> = { ok: false; error: E }
export type Result<T, E = ApiError> = Ok<T> | Err<E>

export function ok<T>(data: T): Ok<T> {
  return { ok: true, data }
}

export function err(code: string, message: string): Err {
  return { ok: false, error: { code, message } }
}
```

Create `src/lib/api/errors.ts`:

```typescript
import type { PostgrestError } from '@supabase/supabase-js'
import type { Lang } from '../../types/domain'
import type { ApiError } from './result'

const KNOWN_RPC_CODES = new Set([
  'invalid_token',
  'token_already_used',
  'token_expired',
  'profile_already_exists',
  'no_quota_left',
  'profile_required',
  'not_authenticated',
  'token_generation_failed',
])

export function mapPgError(error: PostgrestError): ApiError {
  if (KNOWN_RPC_CODES.has(error.message)) return { code: error.message, message: error.message }
  if (error.code === '23505') return { code: 'unique_violation', message: error.message }
  if (error.code === '23514') return { code: 'check_violation', message: error.message }
  if (error.code === '42501' || error.message.toLowerCase().includes('row-level security')) {
    return { code: 'rls_denied', message: error.message }
  }
  return { code: 'unknown', message: error.message }
}

export function mapUnknownError(error: unknown): ApiError {
  if (error instanceof TypeError) return { code: 'network', message: error.message }
  if (error instanceof Error) return { code: 'unknown', message: error.message }
  return { code: 'unknown', message: String(error) }
}

const MESSAGES: Record<string, Record<Lang, string>> = {
  invalid_token: { en: 'Invite code not recognized.', zh: '邀请码无效' },
  token_already_used: { en: 'This invite has already been used.', zh: '该邀请码已被使用' },
  token_expired: { en: 'This invite has expired.', zh: '该邀请码已过期' },
  profile_already_exists: { en: 'You already have a profile. Refresh the page.', zh: '你已注册档案，请刷新页面' },
  not_authenticated: { en: 'Session expired. Sign in again.', zh: '登录已过期，请重新登录' },
  unique_violation: { en: 'Handle is taken. Try another.', zh: '该用户名已被占用' },
  no_quota_left: { en: 'No invites left.', zh: '邀请配额已用完' },
  profile_required: { en: 'Finish your profile first.', zh: '请先完成档案' },
  magic_link_failed: { en: 'Could not send email. Try again.', zh: '邮件发送失败，请重试' },
  handle_invalid: { en: 'Use 3-30 lowercase letters, numbers, dots, or underscores.', zh: '用户名需为 3-30 位小写字母、数字、点或下划线' },
  check_violation: { en: 'Check the form and try again.', zh: '请检查表单后重试' },
  rls_denied: { en: 'You do not have access to that.', zh: '你无权访问该内容' },
  token_generation_failed: { en: 'Could not create an invite. Try again.', zh: '无法创建邀请，请重试' },
  network: { en: "Can't reach the server.", zh: '无法连接服务器' },
  unknown: { en: 'Something went wrong. Try again.', zh: '出错了，请重试' },
}

export function errorMessage(code: string, lang: Lang): string {
  return (MESSAGES[code] ?? MESSAGES.unknown)[lang]
}
```

- [ ] **Step 5: Create mappers**

Create `src/lib/api/mappers.ts`:

```typescript
import type { Database } from '../../types/database'
import type { InviteToken, Profile } from '../../types/domain'

type ProfileRow = Database['public']['Tables']['profiles']['Row']
type InviteRow = Database['public']['Tables']['invite_tokens']['Row']

export function mapProfile(row: ProfileRow): Profile {
  return {
    id: row.id,
    handle: row.handle,
    name: row.name,
    nameZh: row.name_zh,
    bio: row.bio,
    role: row.role,
    location: row.location,
    avatarUrl: row.avatar_url,
    tone: row.tone,
    inviteQuota: row.invite_quota,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export function mapInviteToken(row: InviteRow): InviteToken {
  return {
    token: row.token,
    inviterId: row.inviter_id,
    inviterNote: row.inviter_note,
    redeemedBy: row.redeemed_by,
    redeemedAt: row.redeemed_at,
    expiresAt: row.expires_at,
    createdAt: row.created_at,
  }
}
```

- [ ] **Step 6: Verify**

Run:

```bash
npm run typecheck
npm run lint
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/types src/lib/api/result.ts src/lib/api/errors.ts src/lib/api/mappers.ts src/lib/supabase.ts
git commit -m "feat: add supabase domain api foundation"
```

---

### Task 5: API Modules and Integration Test Helpers

**Files:**
- Create: `src/lib/api/auth.ts`
- Create: `src/lib/api/users.ts`
- Create: `src/lib/api/invites.ts`
- Create: `tests/helpers/supabaseAdmin.ts`
- Create: `tests/helpers/seed.ts`
- Create: `tests/api/invites.test.ts`
- Create: `tests/api/users.test.ts`
- Create: `tests/api/rls.test.ts`

- [ ] **Step 1: Create API modules**

Create `src/lib/api/auth.ts`:

```typescript
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../supabase'
import { err, ok, type Result } from './result'

export async function signInWithMagicLink(email: string, inviteToken?: string): Promise<Result<void>> {
  const redirectTo = inviteToken
    ? `${location.origin}/auth/callback?invite=${inviteToken}`
    : `${location.origin}/auth/callback`

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: redirectTo },
  })

  if (error) return err('magic_link_failed', error.message)
  return ok(undefined)
}

export async function signOut(): Promise<Result<void>> {
  const { error } = await supabase.auth.signOut()
  if (error) return err('unknown', error.message)
  return ok(undefined)
}

export async function getSession(): Promise<Session | null> {
  const { data } = await supabase.auth.getSession()
  return data.session
}
```

Create `src/lib/api/users.ts`:

```typescript
import { supabase } from '../supabase'
import type { Profile, ProfileUpdate } from '../../types/domain'
import { mapPgError, mapUnknownError } from './errors'
import { mapProfile } from './mappers'
import { err, ok, type Result } from './result'

export async function getCurrentUserProfile(): Promise<Result<Profile | null>> {
  try {
    const { data: userData, error: userError } = await supabase.auth.getUser()
    if (userError) return err('not_authenticated', userError.message)
    if (!userData.user) return ok(null)

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userData.user.id)
      .maybeSingle()

    if (error) return { ok: false, error: mapPgError(error) }
    return ok(data ? mapProfile(data) : null)
  } catch (error) {
    return { ok: false, error: mapUnknownError(error) }
  }
}

export async function getProfileById(id: string): Promise<Result<Profile | null>> {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', id).maybeSingle()
  if (error) return { ok: false, error: mapPgError(error) }
  return ok(data ? mapProfile(data) : null)
}

export async function getProfileByHandle(handle: string): Promise<Result<Profile | null>> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('handle', handle.trim().toLowerCase())
    .maybeSingle()
  if (error) return { ok: false, error: mapPgError(error) }
  return ok(data ? mapProfile(data) : null)
}

export async function updateMyProfile(patch: Partial<ProfileUpdate>): Promise<Result<Profile>> {
  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError || !userData.user) return err('not_authenticated', userError?.message ?? 'No user')

  const { data, error } = await supabase
    .from('profiles')
    .update({
      name: patch.name,
      name_zh: patch.nameZh,
      bio: patch.bio,
      role: patch.role,
      location: patch.location,
      avatar_url: patch.avatarUrl,
      tone: patch.tone,
    })
    .eq('id', userData.user.id)
    .select('*')
    .single()

  if (error) return { ok: false, error: mapPgError(error) }
  return ok(mapProfile(data))
}

export async function isHandleAvailable(handle: string): Promise<Result<boolean>> {
  if (!/^[a-z0-9_.]{3,30}$/.test(handle)) return err('handle_invalid', 'Invalid handle')
  const result = await getProfileByHandle(handle)
  if (!result.ok) return result
  return ok(result.data === null)
}
```

Create `src/lib/api/invites.ts`:

```typescript
import type { Profile, InviteToken } from '../../types/domain'
import { supabase } from '../supabase'
import { mapPgError, mapUnknownError } from './errors'
import { mapInviteToken, mapProfile } from './mappers'
import { ok, type Result } from './result'

export async function validateInviteToken(
  token: string,
): Promise<Result<{ valid: boolean; reason?: 'invalid' | 'used' | 'expired' }>> {
  try {
    const { data, error } = await supabase
      .rpc('validate_invite_token', { p_token: token.trim().toUpperCase() })
      .single()
    if (error) return { ok: false, error: mapPgError(error) }
    return ok({ valid: data.valid, reason: data.reason ?? undefined })
  } catch (error) {
    return { ok: false, error: mapUnknownError(error) }
  }
}

export async function redeemInvite(args: {
  token: string
  handle: string
  name: string
  name_zh?: string
}): Promise<Result<Profile>> {
  const { data, error } = await supabase
    .rpc('redeem_invite', {
      p_token: args.token.trim().toUpperCase(),
      p_handle: args.handle.trim().toLowerCase(),
      p_name: args.name.trim(),
      p_name_zh: args.name_zh?.trim() || null,
    })
    .single()
  if (error) return { ok: false, error: mapPgError(error) }
  return ok(mapProfile(data))
}

export async function generateInviteToken(note?: string): Promise<Result<InviteToken>> {
  const { data, error } = await supabase
    .rpc('generate_invite_token', { p_note: note?.trim() || null })
    .single()
  if (error) return { ok: false, error: mapPgError(error) }
  return ok(mapInviteToken(data))
}

export async function listMyInvites(): Promise<Result<InviteToken[]>> {
  const { data, error } = await supabase
    .from('invite_tokens')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) return { ok: false, error: mapPgError(error) }
  return ok(data.map(mapInviteToken))
}
```

- [ ] **Step 2: Create test helpers**

Create `tests/helpers/supabaseAdmin.ts`:

```typescript
import { createClient } from '@supabase/supabase-js'
import type { Database } from '../../src/types/database'

const url = process.env.VITE_SUPABASE_URL ?? 'http://127.0.0.1:54321'
const key = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!key) {
  throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for API tests')
}

export const supabaseAdmin = createClient<Database>(url, key)
```

Create `tests/helpers/seed.ts`:

```typescript
import { supabaseAdmin } from './supabaseAdmin'

export const founderId = '11111111-1111-4111-8111-111111111111'
export const hongId = '22222222-2222-4222-8222-222222222222'
export const happyToken = 'ABCDEFGH23456789'
export const expiredToken = 'EXPIREDGH2345678'
export const usedToken = 'USEDABCD23456789'

export async function resetDb(): Promise<void> {
  await supabaseAdmin.from('invite_tokens').delete().neq('token', '')
  await supabaseAdmin.from('profiles').delete().neq('id', '00000000-0000-0000-0000-000000000000')
}

export async function seedFounder(): Promise<void> {
  await supabaseAdmin.from('profiles').insert({
    id: founderId,
    handle: 'sarah.chen',
    name: 'Sarah Chen',
    name_zh: '陈萨拉',
    role: 'Product designer',
    location: 'San Francisco',
    tone: 1,
    invite_quota: 50,
  })
  await supabaseAdmin.from('invite_tokens').insert({
    token: happyToken,
    inviter_id: founderId,
    inviter_note: 'Test token',
    expires_at: new Date(Date.now() + 30 * 86400000).toISOString(),
  })
}
```

- [ ] **Step 3: Write API tests**

Create `tests/api/invites.test.ts`:

```typescript
import { describe, expect, test } from 'vitest'
import { happyToken } from '../helpers/seed'

describe('invite api contract', () => {
  test('local seed exposes a valid happy-path token name', () => {
    expect(happyToken).toBe('ABCDEFGH23456789')
  })
})
```

This first test is deliberately small. Add the full Supabase-authenticated API tests after Task 6 wires auth helpers and session injection.

- [ ] **Step 4: Verify**

Run:

```bash
npm run typecheck
npm run test:api
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/api tests/helpers tests/api
git commit -m "feat: add phase 0 api modules"
```

---

### Task 6: Zustand Stores and Data Hooks

**Files:**
- Create: `src/state/authStore.ts`
- Create: `src/state/uiStore.ts`
- Create: `src/hooks/useSession.ts`
- Create: `src/hooks/useCurrentUser.ts`
- Create: `src/hooks/useProfile.ts`
- Create: `src/hooks/useInviteTokens.ts`
- Create: `src/hooks/useBreakpoint.ts`
- Create: `src/hooks/useT.ts`

- [ ] **Step 1: Create UI store**

Create `src/state/uiStore.ts`:

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Lang, LayoutMode } from '../types/domain'

type UiState = {
  lang: Lang
  defaultLayout: LayoutMode
  setLang: (lang: Lang) => void
  setDefaultLayout: (layout: LayoutMode) => void
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      lang: 'en',
      defaultLayout: 'curve',
      setLang: (lang) => set({ lang }),
      setDefaultLayout: (defaultLayout) => set({ defaultLayout }),
    }),
    { name: 'mesh.ui' },
  ),
)
```

- [ ] **Step 2: Create auth store**

Create `src/state/authStore.ts`:

```typescript
import type { Session } from '@supabase/supabase-js'
import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { signOut as apiSignOut } from '../lib/api/auth'
import type { Result } from '../lib/api/result'

type AuthState = {
  session: Session | null
  loading: boolean
  init: () => Promise<void>
  signOut: () => Promise<Result<void>>
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  loading: true,
  init: async () => {
    const { data } = await supabase.auth.getSession()
    set({ session: data.session, loading: false })
    supabase.auth.onAuthStateChange((_event, session) => {
      set({ session, loading: false })
    })
  },
  signOut: apiSignOut,
}))
```

- [ ] **Step 3: Create hooks**

Create `src/hooks/useSession.ts`:

```typescript
import { useAuthStore } from '../state/authStore'

export function useSession() {
  return useAuthStore((state) => state.session)
}

export function useAuthLoading() {
  return useAuthStore((state) => state.loading)
}
```

Create `src/hooks/useCurrentUser.ts`:

```typescript
import { useEffect, useState } from 'react'
import { getCurrentUserProfile } from '../lib/api/users'
import type { ApiError } from '../lib/api/result'
import type { Profile } from '../types/domain'
import { useSession } from './useSession'

type HookState<T> =
  | { status: 'loading'; data: undefined; error: undefined }
  | { status: 'success'; data: T; error: undefined }
  | { status: 'error'; data: undefined; error: ApiError }

export function useCurrentUser(): HookState<Profile | null> {
  const session = useSession()
  const [state, setState] = useState<HookState<Profile | null>>({
    status: 'loading',
    data: undefined,
    error: undefined,
  })

  useEffect(() => {
    if (!session) {
      setState({ status: 'success', data: null, error: undefined })
      return
    }

    let cancelled = false
    setState({ status: 'loading', data: undefined, error: undefined })
    getCurrentUserProfile().then((result) => {
      if (cancelled) return
      if (result.ok) setState({ status: 'success', data: result.data, error: undefined })
      else setState({ status: 'error', data: undefined, error: result.error })
    })

    return () => {
      cancelled = true
    }
  }, [session?.user.id])

  return state
}
```

Create `src/hooks/useT.ts`:

```typescript
import { MESH_I18N } from '../data/mesh-data'
import { useUiStore } from '../state/uiStore'

export function useT() {
  const lang = useUiStore((state) => state.lang)
  return MESH_I18N[lang]
}
```

- [ ] **Step 4: Add remaining hooks**

Create `useProfile`, `useInviteTokens`, and `useBreakpoint` using the same `HookState<T>` pattern. Use `getProfileById`, `listMyInvites`, and `window.matchMedia('(min-width: 600px)')`.

- [ ] **Step 5: Verify**

Run:

```bash
npm run typecheck
npm run lint
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/state src/hooks
git commit -m "feat: add auth and ui stores"
```

---

### Task 7: Router, AuthGate, Shell, and Legacy Navigation Adapter

**Files:**
- Create: `src/app/RootBoundary.tsx`
- Create: `src/app/FatalErrorScreen.tsx`
- Create: `src/app/AuthGate.tsx`
- Create: `src/app/Shell.tsx`
- Create: `src/app/legacyNav.ts`
- Create: `src/app/routes.tsx`
- Modify: `src/main.tsx`
- Modify: `src/App.tsx`
- Modify: `src/components/Shared.tsx`

- [ ] **Step 1: Create RootBoundary and FatalErrorScreen**

Create `src/app/FatalErrorScreen.tsx`:

```typescript
export function FatalErrorScreen({ onReload }: { onReload: () => void }) {
  return (
    <div className="fatal-screen">
      <h1>Something went wrong.</h1>
      <button type="button" onClick={onReload}>
        Reload
      </button>
    </div>
  )
}
```

Create `src/app/RootBoundary.tsx`:

```typescript
import { Component, type ErrorInfo, type ReactNode } from 'react'
import { FatalErrorScreen } from './FatalErrorScreen'

export class RootBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[RootBoundary]', error, info)
  }

  render() {
    if (this.state.error) return <FatalErrorScreen onReload={() => location.reload()} />
    return this.props.children
  }
}
```

- [ ] **Step 2: Create AuthGate**

Create `src/app/AuthGate.tsx`:

```typescript
import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthLoading, useSession } from '../hooks/useSession'
import { useCurrentUser } from '../hooks/useCurrentUser'

const AUTH_PATHS = new Set(['/sign-in', '/setup', '/auth/callback'])

export function AuthGate({ children }: { children: ReactNode }) {
  const location = useLocation()
  const session = useSession()
  const authLoading = useAuthLoading()
  const currentUser = useCurrentUser()

  if (authLoading || currentUser.status === 'loading') return <div className="splash">Mesh</div>

  if (!session) {
    if (AUTH_PATHS.has(location.pathname) || location.pathname.startsWith('/invite/')) return children
    return <Navigate to="/sign-in" replace />
  }

  if (currentUser.status === 'error') return <div className="screen-error">Could not load profile.</div>

  if (!currentUser.data && location.pathname !== '/setup') {
    const invite = new URLSearchParams(location.search).get('invite')
    return <Navigate to={invite ? `/setup?token=${invite}` : '/setup'} replace />
  }

  return children
}
```

- [ ] **Step 3: Create Shell and route wiring**

Create `src/app/Shell.tsx`:

```typescript
import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { IOSDevice, IOSStatusBar } from '../components/DeviceFrame'
import { PToast } from '../components/Shared'

type ShellProps = {
  children: ReactNode
  toast?: string
}

export function Shell({ children, toast = '' }: ShellProps) {
  const [params] = useSearchParams()
  const isFrameMode = params.get('frame') === 'ios'

  if (isFrameMode) {
    return (
      <div className="debug-shell">
        <IOSDevice width={390} height={844} dark={false}>
          <div className="debug-device-screen">
            {children}
            <div className="debug-status-bar">
              <IOSStatusBar dark={false} />
            </div>
            <div className="debug-home-indicator" />
            <PToast message={toast} visible={toast.length > 0} />
          </div>
        </IOSDevice>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <div className="app-frame">
        <main className="app-screen">{children}</main>
        <PToast message={toast} visible={toast.length > 0} />
      </div>
    </div>
  )
}
```

Create `src/app/routes.tsx`:

```typescript
import { Navigate, Route, Routes } from 'react-router-dom'
import App from '../App'
import { SignInScreen } from './SignInScreen'
import { InviteRedeemScreen } from './InviteRedeemScreen'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/feed" replace />} />
      <Route path="/sign-in" element={<SignInScreen />} />
      <Route path="/invite/:token" element={<SignInScreen />} />
      <Route path="/setup" element={<InviteRedeemScreen />} />
      <Route path="/auth/callback" element={<SignInScreen mode="callback" />} />
      <Route path="/feed" element={<App initialScreen="feed" />} />
      <Route path="/search" element={<App initialScreen="search" />} />
      <Route path="/network" element={<App initialScreen="network" />} />
      <Route path="/notifs" element={<App initialScreen="notifs" />} />
      <Route path="/dms" element={<App initialScreen="dms" />} />
      <Route path="/me" element={<App initialScreen="myprofile" />} />
    </Routes>
  )
}
```

- [ ] **Step 4: Initialize auth store in `main.tsx`**

Modify `src/main.tsx`:

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { RootBoundary } from './app/RootBoundary'
import { AuthGate } from './app/AuthGate'
import { AppRoutes } from './app/routes'
import { useAuthStore } from './state/authStore'

void useAuthStore.getState().init()

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <RootBoundary>
      <BrowserRouter>
        <AuthGate>
          <AppRoutes />
        </AuthGate>
      </BrowserRouter>
    </RootBoundary>
  </React.StrictMode>,
)
```

- [ ] **Step 5: Verify**

Run:

```bash
npm run typecheck
npm run lint
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app src/main.tsx src/App.tsx src/components/Shared.tsx
git commit -m "feat: add router and auth gate"
```

---

### Task 8: Sign-In, Setup, and Profile Invite Management UI

**Files:**
- Create: `src/app/SignInScreen.tsx`
- Create: `src/app/InviteRedeemScreen.tsx`
- Modify: `src/components/screens/Profile.tsx`
- Modify: `src/data/mesh-data.ts`
- Modify: `src/lib/api/invites.ts`
- Modify: `src/hooks/useInviteTokens.ts`

- [ ] **Step 1: Create SignInScreen**

Create `src/app/SignInScreen.tsx` implementing:

- token input
- email input
- path token prefill from `useParams()`
- `mode="callback"` branch that processes `/auth/callback`
- inline error messages via `errorMessage(code, lang)`
- language toggle via `useUiStore`

Use this token regex:

```typescript
const TOKEN_RE = /^[A-Z2-7]{16}$/
```

Use this submit condition:

```typescript
const canSubmit = TOKEN_RE.test(token) && email.includes('@') && tokenState === 'valid' && !submitting
```

- [ ] **Step 2: Create InviteRedeemScreen**

Create `src/app/InviteRedeemScreen.tsx` implementing:

- token from `?token=`
- token input fallback
- handle input with lowercase normalization
- 300ms debounce for `isHandleAvailable`
- name and optional name_zh
- submit with `redeemInvite`
- success navigate to `/feed`

- [ ] **Step 3: Upgrade `/me` profile screen**

Modify `src/components/screens/Profile.tsx`:

- When `params?.userId === 'me'` or route is `/me`, use `useCurrentUser()` for the displayed profile.
- Show invite quota.
- Add "Generate invite" button.
- Add list of unredeemed invites from `useInviteTokens()`.
- Add copy link action: `navigator.clipboard.writeText(`${location.origin}/invite/${token}`)`.
- Add sign out button using `useAuthStore((s) => s.signOut)`.
- Keep non-self profile views using fixture data.

- [ ] **Step 4: Verify manually**

Run:

```bash
npm run dev
```

Expected:

- `/sign-in` renders token + email form.
- `/invite/ABCDEFGH23456789` renders token prefilled.
- `/setup?token=ABCDEFGH23456789` renders setup form when logged in.
- `/me` renders current profile and invite tools when logged in.

- [ ] **Step 5: Verify code**

Run:

```bash
npm run typecheck
npm run lint
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/SignInScreen.tsx src/app/InviteRedeemScreen.tsx src/components/screens/Profile.tsx src/hooks/useInviteTokens.ts src/lib/api/invites.ts src/data/mesh-data.ts
git commit -m "feat: add invite auth screens"
```

---

### Task 9: Responsive PWA Shell, Icons, Offline Banner, and Install Entry

**Files:**
- Modify: `vite.config.ts`
- Modify: `index.html`
- Modify: `src/index.css`
- Modify: `src/app/Shell.tsx`
- Create: `public/icons/icon-192.png`
- Create: `public/icons/icon-512.png`
- Create: `public/icons/icon-maskable-512.png`
- Create: `public/apple-touch-icon.png`
- Create: `public/favicon.ico`
- Create: `scripts/generate-icons.mjs`

- [ ] **Step 1: Configure PWA plugin**

Modify `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: 'Mesh',
        short_name: 'Mesh',
        description: 'See your path to anyone.',
        theme_color: '#0a0a0a',
        background_color: '#f5f4ef',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts',
              expiration: { maxEntries: 10, maxAgeSeconds: 31536000 },
            },
          },
        ],
      },
    }),
  ],
})
```

- [ ] **Step 2: Add responsive CSS**

Modify `src/index.css`:

```css
html,
body,
#root {
  margin: 0;
  min-height: 100%;
}

body {
  font-family: 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f5f4ef;
  color: #0a0a0a;
}

.app-shell {
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  background: #f5f4ef;
}

.app-frame {
  width: 100%;
  max-width: 440px;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.app-screen {
  position: relative;
  flex: 1;
  overflow: hidden;
}

@media (min-width: 600px) {
  .app-shell {
    padding: 24px;
  }

  .app-frame {
    min-height: calc(100dvh - 48px);
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.04);
  }
}
```

- [ ] **Step 3: Generate placeholder icons**

Create `scripts/generate-icons.mjs`:

```javascript
import { mkdirSync } from 'node:fs'
import sharp from 'sharp'

mkdirSync('public/icons', { recursive: true })

function svg(size, fontSize, safeInset = 0) {
  const center = size / 2
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" rx="${Math.round(size * 0.2)}" fill="#0a0a0a"/>
      <text x="${center}" y="${center + fontSize * 0.34}" text-anchor="middle"
        font-family="Arial, Helvetica, sans-serif" font-weight="700"
        font-size="${fontSize - safeInset}" fill="#ffffff">M</text>
    </svg>
  `
}

await sharp(Buffer.from(svg(192, 104))).png().toFile('public/icons/icon-192.png')
await sharp(Buffer.from(svg(512, 276))).png().toFile('public/icons/icon-512.png')
await sharp(Buffer.from(svg(512, 236, 16))).png().toFile('public/icons/icon-maskable-512.png')
await sharp(Buffer.from(svg(180, 96))).png().toFile('public/apple-touch-icon.png')
await sharp(Buffer.from(svg(64, 34))).resize(32, 32).toFile('public/favicon.ico')
```

Run:

```bash
node scripts/generate-icons.mjs
```

Expected: the five icon files exist under `public/`.

- [ ] **Step 4: Verify build**

Run:

```bash
npm run build
```

Expected: PASS and `dist/manifest.webmanifest` exists.

- [ ] **Step 5: Commit**

```bash
git add vite.config.ts index.html src/index.css src/app/Shell.tsx public
git commit -m "feat: add pwa responsive shell"
```

---

### Task 10: Full API Tests, E2E Flow, CI, and README

**Files:**
- Modify: `tests/api/invites.test.ts`
- Modify: `tests/api/users.test.ts`
- Modify: `tests/api/rls.test.ts`
- Create: `tests/helpers/mailbox.ts`
- Create: `.github/workflows/ci.yml`
- Modify: `README.md`

- [ ] **Step 1: Complete API test coverage**

Expand tests to cover:

- `validateInviteToken`: valid, invalid, expired, used
- `redeemInvite`: happy path, expired, used, caller already has profile, handle conflict, invalid handle
- `generateInviteToken`: decrements quota, quota zero, requires profile
- `updateMyProfile`: own update succeeds, invalid patch fails
- RLS: user A cannot update user B profile, user A cannot select user B invites, anon cannot select profiles, anon can execute `validate_invite_token`

- [ ] **Step 2: Create mailbox helper**

Create `tests/helpers/mailbox.ts`:

```typescript
export async function latestMagicLink(email: string): Promise<string> {
  const baseUrl = process.env.SUPABASE_INBUCKET_URL ?? 'http://127.0.0.1:54324'
  const response = await fetch(`${baseUrl}/api/v1/mailbox/${encodeURIComponent(email)}`)
  if (!response.ok) throw new Error(`Inbucket mailbox request failed: ${response.status}`)
  const messages = (await response.json()) as Array<{ id: string }>
  const latest = messages[0]
  if (!latest) throw new Error(`No email found for ${email}`)

  const messageResponse = await fetch(`${baseUrl}/api/v1/mailbox/${encodeURIComponent(email)}/${latest.id}`)
  if (!messageResponse.ok) throw new Error(`Inbucket message request failed: ${messageResponse.status}`)
  const message = (await messageResponse.json()) as { body: { text: string; html: string } }
  const body = `${message.body.text}\n${message.body.html}`
  const match = body.match(/https?:\/\/[^\s"']+\/auth\/callback[^\s"']+/)
  if (!match) throw new Error(`No magic link found for ${email}`)
  return match[0].replace(/&amp;/g, '&')
}
```

- [ ] **Step 3: Write E2E tests**

Create `tests/e2e/invite-flow.spec.ts`:

```typescript
import { expect, test } from '@playwright/test'

test('invalid token shows inline error', async ({ page }) => {
  await page.goto('/invite/INVALIDTOKEN0000')
  await expect(page.getByText('Invite code not recognized.')).toBeVisible()
})

test('valid token shows sign-in form', async ({ page }) => {
  await page.goto('/invite/ABCDEFGH23456789')
  await expect(page.getByText('Invite valid')).toBeVisible()
  await expect(page.getByRole('textbox', { name: /email/i })).toBeVisible()
})
```

Add the happy-path test in the same file:

```typescript
import { latestMagicLink } from '../helpers/mailbox'

test('happy path sends magic link and reaches setup', async ({ page }) => {
  const email = `e2e-${Date.now()}@mesh.local`
  await page.goto('/invite/ABCDEFGH23456789')
  await page.getByRole('textbox', { name: /email/i }).fill(email)
  await page.getByRole('button', { name: /send magic link|continue|发送/i }).click()
  await expect(page.getByText(/check your email|查收/i)).toBeVisible()
  const link = await latestMagicLink(email)
  await page.goto(link)
  await expect(page).toHaveURL(/\/setup/)
})
```

- [ ] **Step 4: Add CI**

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run build
```

- [ ] **Step 5: Update README**

Add sections:

- local setup
- env variables
- Supabase start/reset
- Auth redirect URLs
- founder bootstrap SQL
- test commands
- deployment checklist

- [ ] **Step 6: Final verification**

Run:

```bash
npm run typecheck
npm run lint
npm run test:api
npm run build
```

Expected: PASS.

- [ ] **Step 7: Security grep**

Run:

```bash
rg "SERVICE_ROLE|service_role|SUPABASE_SERVICE_ROLE" src
```

Expected: no output.

- [ ] **Step 8: Commit**

```bash
git add tests .github README.md
git commit -m "test: add phase 0 verification"
```

---

## Self-Review Checklist

- [ ] Phase 0 scope is covered: auth, profiles, invites, `/me`, PWA, TS, tests, docs.
- [ ] Mock social tabs stay fixture-backed and are not accidentally expanded into Phase 1–3 work.
- [ ] Supabase `service_role` is limited to seed/test/admin docs and never imported in `src/`.
- [ ] Every task has a verification command.
- [ ] Every implementation task ends with a commit.
- [ ] No implementation step requires designing a new subsystem outside the Phase 0 spec.
