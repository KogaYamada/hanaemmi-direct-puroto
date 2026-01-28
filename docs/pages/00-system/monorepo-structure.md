# モノレポ構成案

## 1. ディレクトリ構成

```
hanaemi-direct/
├── apps/
│   ├── enterprise/              # 企業側ポータル
│   │   ├── src/
│   │   │   ├── app/             # App Router pages
│   │   │   │   ├── (auth)/      # 認証が必要なルート
│   │   │   │   ├── api/         # API Routes
│   │   │   │   └── layout.tsx
│   │   │   ├── components/      # アプリ固有コンポーネント
│   │   │   └── lib/             # アプリ固有ロジック
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
│   │   ├── .env.local           # ローカル環境変数
│   │   └── package.json
│   │
│   ├── facility/                # 事業所側ポータル
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── (auth)/
│   │   │   │   ├── api/
│   │   │   │   └── layout.tsx
│   │   │   ├── components/
│   │   │   └── lib/
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
│   │   ├── .env.local
│   │   └── package.json
│   │
│   └── docs/                    # ドキュメントサイト (Nextra)
│       ├── pages/
│       └── package.json
│
├── packages/
│   ├── ui/                      # 共通UIコンポーネント
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Badge.tsx
│   │   │   │   ├── ChatPanel.tsx
│   │   │   │   └── index.ts
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── database/                # Supabase クライアント & 型定義
│   │   ├── src/
│   │   │   ├── client.ts        # Supabaseクライアント初期化
│   │   │   ├── types.ts         # DB型定義(自動生成)
│   │   │   ├── queries/         # 共通クエリ関数
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── auth/                    # 認証ロジック
│   │   ├── src/
│   │   │   ├── middleware.ts    # Next.js Middleware用
│   │   │   ├── hooks.ts         # useUser, useSession等
│   │   │   ├── server.ts        # Server Components用
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── shared/                  # 共通ビジネスロジック
│   │   ├── src/
│   │   │   ├── constants/       # 定数(ステータス定義等)
│   │   │   ├── utils/           # ユーティリティ関数
│   │   │   ├── validations/     # Zodスキーマ
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   └── config/                  # 共通設定
│       ├── eslint/
│       ├── typescript/
│       └── tailwind/
│
├── supabase/                    # Supabase設定
│   ├── migrations/              # DBマイグレーション
│   ├── seed.sql                 # 初期データ
│   └── config.toml
│
├── turbo.json                   # Turborepo設定
├── package.json                 # ルートpackage.json
├── pnpm-workspace.yaml          # pnpmワークスペース設定
├── .env.example                 # 環境変数テンプレート
└── .github/
    └── workflows/
        ├── ci.yml               # PR時のCI
        └── deploy.yml           # デプロイ
```

---

## 2. パッケージ詳細

### 2.1 apps/enterprise（企業側ポータル）

| 項目 | 内容 |
|------|------|
| フレームワーク | Next.js 15 (App Router) |
| 主要機能 | 候補者検索、スカウト送信、選考管理 |
| デプロイ先 | Vercel |
| URL | `enterprise.hanaemi-direct.jp` |

### 2.2 apps/facility（事業所側ポータル）

| 項目 | 内容 |
|------|------|
| フレームワーク | Next.js 15 (App Router) |
| 主要機能 | 候補者登録、スカウト確認、応募管理 |
| デプロイ先 | Vercel |
| URL | `facility.hanaemi-direct.jp` |

### 2.3 packages/ui（共通UIコンポーネント）

**含めるコンポーネント:**
- Button, Card, Badge, Input, Dialog
- ChatPanel（チャットUI）
- StatusBadge（ステータス表示）
- CandidateCard（候補者カード）

**利用方法:**
```tsx
import { Button, Card, ChatPanel } from '@hanaemi/ui'
```

### 2.4 packages/database（Supabaseクライアント）

**含める内容:**
- Supabaseクライアント初期化
- 型定義（`supabase gen types`で自動生成）
- 共通クエリ関数

**利用方法:**
```tsx
import { supabase, type Candidate, type Scout } from '@hanaemi/database'
import { getCandidates, getScoutById } from '@hanaemi/database/queries'
```

### 2.5 packages/auth（認証ロジック）

**含める内容:**
- Middleware用の認証チェック
- React Hooks（useUser, useSession）
- Server Components用のセッション取得

**利用方法:**
```tsx
// Middleware
import { withAuth } from '@hanaemi/auth/middleware'

// Client Components
import { useUser } from '@hanaemi/auth'

// Server Components
import { getSession } from '@hanaemi/auth/server'
```

### 2.6 packages/shared（共通ロジック）

**含める内容:**
- ステータス定義（`ScoutStatus`等）
- バリデーションスキーマ（Zod）
- ユーティリティ関数（日付フォーマット等）

---

## 3. 環境変数管理

### 3.1 ファイル構成

```
hanaemi-direct/
├── .env.example           # テンプレート（Gitにコミット）
├── apps/
│   ├── enterprise/
│   │   ├── .env.local     # ローカル開発用（Gitignore）
│   │   └── .env.test      # テスト用
│   └── facility/
│       ├── .env.local
│       └── .env.test
```

### 3.2 環境変数一覧

```bash
# .env.example

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx
SUPABASE_SERVICE_ROLE_KEY=eyJxxx  # サーバーサイドのみ

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Vertex AI (サーバーサイドのみ)
GOOGLE_CLOUD_PROJECT_ID=xxx
GOOGLE_APPLICATION_CREDENTIALS=./service-account.json
```

### 3.3 Vercel環境変数設定

| 環境 | 設定方法 |
|------|---------|
| Production | Vercel Dashboard > Settings > Environment Variables |
| Preview | 同上（Preview環境にチェック） |
| Development | `.env.local` ファイル |

---

## 4. 認証設計

### 4.1 認証フロー

```mermaid
sequenceDiagram
    participant U as User
    participant M as Middleware
    participant A as App
    participant S as Supabase Auth

    U->>A: ページアクセス
    M->>S: セッション確認
    alt 未認証
        M->>U: /login にリダイレクト
    else 認証済み
        M->>A: リクエスト続行
    end
    A->>S: ユーザー情報取得
    A->>U: ページ表示
```

### 4.2 Middleware実装

```typescript
// packages/auth/src/middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse, type NextRequest } from 'next/server'

export async function withAuth(request: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req: request, res })
  
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session && request.nextUrl.pathname.startsWith('/(auth)')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  return res
}
```

### 4.3 ロール管理

| ポータル | ロール | 権限 |
|---------|-------|------|
| enterprise | `enterprise_admin` | 全機能 |
| enterprise | `enterprise_user` | スカウト送信等 |
| facility | `facility_admin` | 全機能 |
| facility | `facility_user` | 候補者登録等 |

---

## 5. API設計

### 5.1 API層の選択

| 方式 | 用途 | 配置場所 |
|------|------|---------|
| **Server Actions** | フォーム送信、CRUD操作 | `apps/*/src/app/actions/` |
| **API Routes** | Webhook、外部連携 | `apps/*/src/app/api/` |

### 5.2 Server Actions例

```typescript
// apps/enterprise/src/app/actions/scout.ts
'use server'

import { createServerClient } from '@hanaemi/database'
import { scoutSchema } from '@hanaemi/shared/validations'

export async function sendScout(formData: FormData) {
  const supabase = createServerClient()
  
  const validated = scoutSchema.parse({
    candidateId: formData.get('candidateId'),
    message: formData.get('message'),
  })
  
  const { data, error } = await supabase
    .from('scouts')
    .insert(validated)
  
  if (error) throw error
  return data
}
```

---

## 6. データベース管理

### 6.1 マイグレーション

```bash
# マイグレーション作成
supabase migration new create_candidates_table

# マイグレーション適用（ローカル）
supabase db push

# マイグレーション適用（本番）
supabase db push --linked
```

### 6.2 型定義の自動生成

```bash
# package.json のスクリプト
pnpm db:generate

# 内部的に実行されるコマンド
supabase gen types typescript --project-id <project-id> > packages/database/src/types.ts
```

### 6.3 RLSポリシー管理

```sql
-- supabase/migrations/xxx_rls_policies.sql

-- 候補者データ: 所属事業所のみアクセス可能
CREATE POLICY facility_isolation ON candidates
  FOR ALL USING (facility_id = auth.jwt() ->> 'facility_id');

-- 公開候補者: 企業は公開状態のみ閲覧可能
CREATE POLICY public_candidates ON candidates
  FOR SELECT USING (is_public = true);
```

---

## 7. テスト戦略

### 7.1 テスト種別

| 種別 | ツール | 対象 |
|------|-------|------|
| 単体テスト | Vitest | packages/*, ユーティリティ関数 |
| コンポーネントテスト | Vitest + Testing Library | packages/ui |
| E2Eテスト | Playwright | apps/* の主要フロー |

### 7.2 ディレクトリ構成

```
packages/ui/
├── src/
│   └── components/
│       ├── Button.tsx
│       └── Button.test.tsx    # コンポーネントテスト

apps/enterprise/
├── src/
├── e2e/                       # E2Eテスト
│   ├── scout-flow.spec.ts
│   └── fixtures/
└── vitest.config.ts
```

### 7.3 テストコマンド

```bash
# 単体テスト
pnpm test

# E2Eテスト
pnpm test:e2e

# カバレッジ
pnpm test:coverage
```

---

## 8. CI/CD設定

### 8.1 GitHub Actions: CI

```yaml
# .github/workflows/ci.yml
name: CI

on:
  pull_request:
    branches: [main, develop]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm lint

  type-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm type-check

  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm test

  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm build
```

### 8.2 Vercel自動デプロイ

| ブランチ | 環境 | 自動デプロイ |
|---------|------|------------|
| `main` | Production | ✅ |
| `develop` | Preview | ✅ |
| PR | Preview | ✅ |

---

## 9. Turborepo設定

```json
// turbo.json
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {},
    "type-check": {
      "dependsOn": ["^build"]
    },
    "test": {
      "dependsOn": ["^build"]
    },
    "test:e2e": {
      "dependsOn": ["build"]
    }
  }
}
```

---

## 10. Vercelデプロイ設定

各アプリは独立してVercelプロジェクトとしてデプロイ。

| アプリ | Vercelプロジェクト | ルートディレクトリ |
|--------|-------------------|------------------|
| enterprise | hanaemi-enterprise | `apps/enterprise` |
| facility | hanaemi-facility | `apps/facility` |
| docs | hanaemi-docs | `apps/docs` |

**Vercel設定:**
```
Root Directory: apps/enterprise
Build Command: cd ../.. && pnpm turbo run build --filter=enterprise
Install Command: pnpm install
```

---

## 11. 開発コマンド

```bash
# 全アプリ起動
pnpm dev

# 特定アプリのみ起動
pnpm dev --filter=enterprise
pnpm dev --filter=facility

# ビルド
pnpm build

# 型チェック
pnpm type-check

# テスト
pnpm test
pnpm test:e2e

# リント
pnpm lint

# DB型生成
pnpm db:generate

# マイグレーション
pnpm db:migrate
```

---

## 12. package.json（ルート）

```json
{
  "name": "hanaemi-direct",
  "private": true,
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "lint": "turbo run lint",
    "type-check": "turbo run type-check",
    "test": "turbo run test",
    "test:e2e": "turbo run test:e2e",
    "db:generate": "supabase gen types typescript --project-id $SUPABASE_PROJECT_ID > packages/database/src/types.ts",
    "db:migrate": "supabase db push"
  },
  "devDependencies": {
    "turbo": "^2.0.0",
    "supabase": "^1.150.0"
  },
  "packageManager": "pnpm@9.0.0"
}
```

---

## 13. pnpm-workspace.yaml

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

---

## 14. 次のステップ

1. [ ] プロジェクト初期化（Turborepo + pnpm）
2. [ ] Supabaseプロジェクト作成
3. [ ] 認証パッケージ実装
4. [ ] 基本UIコンポーネント作成
5. [ ] DBスキーマ設計・マイグレーション
6. [ ] CI/CDパイプライン設定
7. [ ] E2Eテスト環境構築
