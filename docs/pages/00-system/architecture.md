# システムアーキテクチャ

## 概要

Rakuco Directは、Vercel + Supabaseを基盤とするモダンなサーバーレスアーキテクチャを採用します。

## アーキテクチャ図

```mermaid
flowchart TB
    subgraph Client["クライアント"]
        EP["企業ポータル"]
        FP["事業所ポータル"]
    end

    subgraph Vercel["Vercel Edge Network"]
        MW["Middleware<br>(認証・ルーティング)"]
        NX["Next.js App Router"]
        API["API Routes"]
    end

    subgraph Supabase["Supabase Platform"]
        AU["Auth"]
        PG["PostgreSQL<br>(RLS有効)"]
        RT["Realtime<br>(チャット)"]
        ST["Storage<br>(ファイル)"]
    end

    subgraph GCP["Google Cloud"]
        VA["Vertex AI<br>(Gemini 2.5)"]
    end

    subgraph External["外部システム"]
        RK["Rakuco API"]
        SR["Stripe<br>(将来)"]
    end

    EP --> MW
    FP --> MW
    MW --> NX
    NX --> API
    API --> AU
    API --> PG
    API --> RT
    API --> ST
    API --> VA
    API --> RK
    API --> SR
```

## コンポーネント構成

| コンポーネント | 役割 | 技術 |
|---------------|------|------|
| **フロントエンド** | ユーザーインターフェース | Next.js (App Router) + React |
| **BFF / API** | サーバーサイドロジック | Next.js API Routes |
| **データベース** | データ永続化 | Supabase PostgreSQL |
| **認証基盤** | ユーザー認証・認可 | Supabase Auth + RLS |
| **リアルタイム** | チャット・通知 | Supabase Realtime |
| **AI Platform** | 候補者レコメンド | Vertex AI (Gemini 2.5) |

## マルチテナント設計

### 3階層モデル

```mermaid
graph TD
    P["Platform<br>(Rakuco Direct)"]
    E1["Enterprise A"]
    E2["Enterprise B"]
    F1["Facility X"]
    F2["Facility Y"]
    F3["Facility Z"]
    C1["Candidates"]
    C2["Candidates"]
    C3["Candidates"]

    P --> E1
    P --> E2
    P --> F1
    P --> F2
    P --> F3
    F1 --> C1
    F2 --> C2
    F3 --> C3
```

### データ分離戦略

| 階層 | 分離キー | 説明 |
|------|---------|------|
| Enterprise | `enterprise_id` | 企業ごとにスカウト・選考データを分離 |
| Facility | `facility_id` | 事業所ごとに候補者データを分離 |
| User | `user_id` | ユーザーごとのアクセス制御 |

## セキュリティ設計

### Row Level Security (RLS)

```sql
-- 候補者データ: 所属事業所のみアクセス可能
CREATE POLICY facility_isolation ON candidates
  FOR ALL USING (facility_id = auth.jwt() ->> 'facility_id');

-- スカウトデータ: 企業は自社データのみ、事業所は対象候補者のみ
CREATE POLICY scout_access ON scouts
  FOR ALL USING (
    enterprise_id = auth.jwt() ->> 'enterprise_id'
    OR candidate_id IN (
      SELECT id FROM candidates WHERE facility_id = auth.jwt() ->> 'facility_id'
    )
  );
```

## デプロイ戦略

| 環境 | URL | 用途 |
|------|-----|------|
| Production | `rakuco-direct.jp` | 本番環境 |
| Staging | `staging.rakuco-direct.jp` | 検証環境 |
| Preview | `*.vercel.app` | PR プレビュー |

## 監視・ログ

| カテゴリ | ツール | 用途 |
|---------|-------|------|
| APM | Vercel Analytics | パフォーマンス監視 |
| Error Tracking | Sentry | エラー追跡 |
| Logging | Supabase Logs | クエリ・API ログ |
