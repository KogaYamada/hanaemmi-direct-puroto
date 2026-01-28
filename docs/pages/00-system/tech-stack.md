# 技術スタック

## 概要

Rakuco Directでは、開発効率とスケーラビリティを重視し、Vercel + Supabase + GCP を採用します。

## フロントエンド

| カテゴリ | 技術 | 選定理由 |
|---------|------|---------|
| フレームワーク | **Next.js 15 (App Router)** | SSR/RSC対応、Vercelとの親和性 |
| 言語 | **TypeScript** | 型安全性、開発効率 |
| 状態管理 | **TanStack Query + Zustand** | サーバー状態とクライアント状態の分離 |
| UIコンポーネント | **shadcn/ui** | カスタマイズ性、アクセシビリティ |
| スタイリング | **Tailwind CSS** | ユーティリティファースト、一貫性 |
| フォーム | **React Hook Form + Zod** | パフォーマンス、バリデーション |

## バックエンド / BFF

| カテゴリ | 技術 | 選定理由 |
|---------|------|---------|
| ランタイム | **Node.js (Edge Runtime)** | Vercel Edge Functions対応 |
| API | **Next.js API Routes** | フロントと統合、型共有 |
| ORM | **Prisma / Supabase Client** | 型安全なDB操作 |
| 認証 | **Supabase Auth** | RLS統合、マルチテナント対応 |

## データベース

| カテゴリ | 技術 | 選定理由 |
|---------|------|---------|
| RDBMS | **Supabase PostgreSQL** | マネージド、RLS対応 |
| リアルタイム | **Supabase Realtime** | WebSocket、チャット機能用 |
| ファイル | **Supabase Storage** | S3互換、統合管理 |

## インフラ / ホスティング

| カテゴリ | 技術 | 選定理由 |
|---------|------|---------|
| ホスティング | **Vercel** | 自動デプロイ、Edge Network |
| CDN | **Vercel Edge Network** | グローバル配信 |
| CI/CD | **GitHub Actions + Vercel** | PRプレビュー、自動デプロイ |
| ドメイン | **Vercel Domains** | SSL自動更新 |

## AI / 機械学習

| カテゴリ | 技術 | 選定理由 |
|---------|------|---------|
| 基盤 | **Google Cloud Vertex AI** | エンタープライズ対応 |
| モデル | **Gemini 2.5 Flash** | 高速推論、コスト効率 |
| 用途 | 候補者レコメンド、マッチングスコア | プロンプトベース実装 |

## 外部サービス連携

| カテゴリ | 技術 | 用途 |
|---------|------|------|
| 決済 | **Stripe Connect** | 将来の課金機能 |
| 既存システム | **Rakuco API** | 候補者データ取得 |
| メール | **SendGrid / Resend** | 通知メール |

## 開発ツール

| カテゴリ | 技術 | 用途 |
|---------|------|------|
| パッケージ管理 | **pnpm** | 高速、ディスク効率 |
| Monorepo | **Turborepo** | ビルド最適化 |
| リンター | **ESLint + Prettier** | コード品質 |
| テスト | **Vitest + Playwright** | 単体・E2Eテスト |
| ドキュメント | **Nextra** | Markdownベース |

## バージョン一覧

| パッケージ | バージョン |
|-----------|-----------|
| Next.js | 15.x |
| React | 19.x |
| TypeScript | 5.x |
| Node.js | 20.x LTS |
| Supabase Client | 2.x |
| Tailwind CSS | 3.x |
| shadcn/ui | latest |
