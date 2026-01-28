# モノレポ構成案

## 1. ディレクトリ構成

```
rakuco-direct/
├── apps/
│   ├── enterprise/              # 企業側ポータル
│   │   ├── src/
│   │   │   ├── app/             # App Router pages
│   │   │   ├── components/      # アプリ固有コンポーネント
│   │   │   └── lib/             # アプリ固有ロジック
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
│   │   └── package.json
│   │
│   ├── facility/                # 事業所側ポータル
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   └── lib/
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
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
├── turbo.json                   # Turborepo設定
├── package.json                 # ルートpackage.json
├── pnpm-workspace.yaml          # pnpmワークスペース設定
└── .github/
    └── workflows/
        └── ci.yml               # GitHub Actions
```

---

## 2. パッケージ詳細

### 2.1 apps/enterprise（企業側ポータル）

| 項目 | 内容 |
|------|------|
| フレームワーク | Next.js 15 (App Router) |
| 主要機能 | 候補者検索、スカウト送信、選考管理 |
| デプロイ先 | Vercel |
| URL | `enterprise.rakuco-direct.jp` |

### 2.2 apps/facility（事業所側ポータル）

| 項目 | 内容 |
|------|------|
| フレームワーク | Next.js 15 (App Router) |
| 主要機能 | 候補者登録、スカウト確認、応募管理 |
| デプロイ先 | Vercel |
| URL | `facility.rakuco-direct.jp` |

### 2.3 packages/ui（共通UIコンポーネント）

**含めるコンポーネント:**
- Button, Card, Badge, Input, Dialog
- ChatPanel（チャットUI）
- StatusBadge（ステータス表示）
- CandidateCard（候補者カード）

**利用方法:**
```tsx
import { Button, Card, ChatPanel } from '@rakuco/ui'
```

### 2.4 packages/database（Supabaseクライアント）

**含める内容:**
- Supabaseクライアント初期化
- 型定義（`supabase gen types`で自動生成）
- RLSポリシー定義

**利用方法:**
```tsx
import { supabase, type Candidate, type Scout } from '@rakuco/database'
```

### 2.5 packages/shared（共通ロジック）

**含める内容:**
- ステータス定義（`ScoutStatus`等）
- バリデーションスキーマ（Zod）
- ユーティリティ関数（日付フォーマット等）

---

## 3. Turborepo設定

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
    }
  }
}
```

---

## 4. Vercelデプロイ設定

各アプリは独立してVercelプロジェクトとしてデプロイ。

| アプリ | Vercelプロジェクト | ルートディレクトリ |
|--------|-------------------|------------------|
| enterprise | rakuco-enterprise | `apps/enterprise` |
| facility | rakuco-facility | `apps/facility` |
| docs | rakuco-docs | `apps/docs` |

**Vercel設定:**
```
Root Directory: apps/enterprise
Build Command: cd ../.. && pnpm turbo run build --filter=enterprise
Install Command: pnpm install
```

---

## 5. 開発コマンド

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

# リント
pnpm lint

# 新しいコンポーネントをuiパッケージに追加
cd packages/ui && pnpm add <package>
```

---

## 6. package.json（ルート）

```json
{
  "name": "rakuco-direct",
  "private": true,
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "lint": "turbo run lint",
    "type-check": "turbo run type-check",
    "db:generate": "cd packages/database && supabase gen types typescript --project-id <project-id> > src/types.ts"
  },
  "devDependencies": {
    "turbo": "^2.0.0"
  },
  "packageManager": "pnpm@9.0.0"
}
```

---

## 7. pnpm-workspace.yaml

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

---

## 8. メリット・デメリット

### メリット
- ✅ 共通コンポーネント・ロジックを一箇所で管理
- ✅ 型定義の一貫性を保証
- ✅ 依存関係のバージョン統一
- ✅ 一つのPRで関連変更をまとめてレビュー

### デメリット
- ⚠️ 初期セットアップがやや複雑
- ⚠️ CI/CDのビルド時間（キャッシュで軽減可能）

---

## 9. 次のステップ

1. [ ] プロジェクト初期化（Turborepo + pnpm）
2. [ ] Supabaseプロジェクト作成
3. [ ] 認証フロー実装
4. [ ] 基本UIコンポーネント移行
