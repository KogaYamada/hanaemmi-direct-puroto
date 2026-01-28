# 型定義

## 概要

フロントエンド・バックエンドで共有する型定義です。

## 候補者関連

```typescript
interface Candidate {
  id: string;
  anonymizedInitial: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  // TBD
}
```

## スカウト関連

```typescript
type ScoutStatus = 
  | 'scout_sent'
  | 'in_progress'
  | 'hired'
  | 'declined';
```
