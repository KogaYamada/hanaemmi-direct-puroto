# 共通コンポーネント

## 概要

企業側・事業所側ポータルで共通して使用するUIコンポーネントの仕様。

## コンポーネント一覧

### レイアウト

| コンポーネント | 用途 |
|---------------|------|
| `Header` | ナビゲーションヘッダー |
| `Sidebar` | サイドナビゲーション |
| `PageContainer` | ページコンテナ |
| `SidePanel` | サイドピーク |

### データ表示

| コンポーネント | 用途 |
|---------------|------|
| `CandidateCard` | 候補者カード（一覧用） |
| `StatusBadge` | ステータスバッジ |
| `StrengthBadge` | 適性バッジ（◎/○/△） |
| `DataTable` | データテーブル |

### フォーム

| コンポーネント | 用途 |
|---------------|------|
| `FormField` | フォームフィールド |
| `SearchFilter` | 検索フィルター |
| `MultiSelect` | マルチセレクト |

### フィードバック

| コンポーネント | 用途 |
|---------------|------|
| `Toast` | トースト通知 |
| `ConfirmDialog` | 確認ダイアログ |
| `LoadingSpinner` | ローディング |

---

## StatusBadge

ステータス表示用バッジ。

### バリエーション

| ステータス | 色 | ラベル |
|-----------|-----|-------|
| `scout_sent` | gray | スカウト送信済 |
| `viewed` | blue | 閲覧済 |
| `applied` | green | 応募 |
| `declined` | red | 辞退 |
| `in_progress` | orange | 選考中 |
| `hired` | emerald | 採用 |
| `rejected` | slate | 不採用 |

### 使用例

```tsx
<StatusBadge status="applied" />
// → 緑色のバッジで「応募」と表示
```

---

## StrengthBadge

適性評価バッジ。

### バリエーション

| 評価 | 色 | 記号 |
|------|-----|-----|
| 高 | green | ◎ |
| 中 | blue | ○ |
| 低 | gray | △ |

### 使用例

```tsx
<StrengthBadge skill="データ入力" rating="high" />
// → ◎ データ入力（緑色）
```

---

## ChatPanel

チャットパネルコンポーネント。

### Props

| Prop | 型 | 説明 |
|------|-----|------|
| `scoutId` | string | スカウトID |
| `currentUserId` | string | 現在のユーザーID |
| `currentUserType` | `'company' \| 'facility'` | ユーザー種別 |

### 機能

- メッセージ一覧表示
- メッセージ送信
- リアルタイム更新（Supabase Realtime）
- 既読表示

### 使用例

```tsx
<ChatPanel
  scoutId="scout-123"
  currentUserId="user-456"
  currentUserType="company"
/>
```
