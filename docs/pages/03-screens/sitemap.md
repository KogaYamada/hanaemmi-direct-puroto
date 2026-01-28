# サイトマップ

## 画面遷移図

```mermaid
flowchart TB
    subgraph Enterprise["企業側ポータル"]
        E_LOGIN["ログイン"]
        E_DASH["ダッシュボード"]
        E_CAND_LIST["候補者一覧"]
        E_CAND_DETAIL["候補者詳細<br>(サイドピーク)"]
        E_SCOUT_LIST["スカウト管理"]
        E_SCOUT_DETAIL["スカウト詳細"]
        E_CHAT["チャット"]
        
        E_LOGIN --> E_DASH
        E_DASH --> E_CAND_LIST
        E_CAND_LIST --> E_CAND_DETAIL
        E_CAND_DETAIL --> E_SCOUT_LIST
        E_DASH --> E_SCOUT_LIST
        E_SCOUT_LIST --> E_SCOUT_DETAIL
        E_SCOUT_DETAIL --> E_CHAT
    end

    subgraph Facility["事業所側ポータル"]
        F_LOGIN["ログイン"]
        F_DASH["ダッシュボード"]
        F_CAND_LIST["候補者一覧"]
        F_CAND_REG["候補者登録"]
        F_CAND_EDIT["候補者編集"]
        F_SCOUT_LIST["スカウト受信"]
        F_SCOUT_DETAIL["スカウト詳細"]
        F_CHAT["チャット"]
        
        F_LOGIN --> F_DASH
        F_DASH --> F_CAND_LIST
        F_CAND_LIST --> F_CAND_REG
        F_CAND_LIST --> F_CAND_EDIT
        F_DASH --> F_SCOUT_LIST
        F_SCOUT_LIST --> F_SCOUT_DETAIL
        F_SCOUT_DETAIL --> F_CHAT
    end
```

## 画面一覧

### 企業側ポータル

| 画面ID | 画面名 | URL | 説明 |
|--------|-------|-----|------|
| E-001 | ログイン | `/login` | 企業ユーザー認証 |
| E-002 | ダッシュボード | `/` | 統計・クイックアクセス |
| E-003 | [候補者一覧](/03-screens/enterprise-candidate-list) | `/candidates` | 候補者検索・フィルタリング |
| E-004 | [候補者詳細](/03-screens/enterprise-candidate-detail) | `/candidates/:id` | スカウトシート閲覧 |
| E-005 | [スカウト管理](/03-screens/enterprise-scout-list) | `/scouts` | 送信済みスカウト一覧 |
| E-006 | [スカウト詳細](/03-screens/enterprise-scout-detail) | `/scouts/:id` | 選考管理・チャット |

### 事業所側ポータル

| 画面ID | 画面名 | URL | 説明 |
|--------|-------|-----|------|
| F-001 | ログイン | `/login` | 事業所ユーザー認証 |
| F-002 | ダッシュボード | `/` | 統計・通知 |
| F-003 | [候補者一覧](/03-screens/facility-candidate-list) | `/candidates` | 登録候補者一覧 |
| F-004 | [候補者登録](/03-screens/facility-candidate-register) | `/candidates/new` | 新規候補者登録 |
| F-005 | 候補者編集 | `/candidates/:id/edit` | 候補者情報編集 |
| F-006 | [スカウト受信](/03-screens/facility-scout-list) | `/scouts` | 受信スカウト一覧 |
| F-007 | [スカウト詳細](/03-screens/facility-scout-detail) | `/scouts/:id` | 応募・辞退・チャット |
