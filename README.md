# Rakuco Direct

障害者の就職・転職支援を行う有料職業紹介サービス「ラクコ人材紹介サービス」のリポジトリです。

## ディレクトリ構成

```
rakuco-direct/
├── prototype/          # プロトタイプ（営業用Mock）
│   ├── apps/
│   │   ├── recruiter/         # 企業側ポータル
│   │   └── facility-portal/   # 事業所側ポータル
│   ├── packages/
│   └── docs/企画書/           # プロトタイプ用企画書
│
├── docs/               # 本番システム仕様書（Nextra）
│   └── pages/
│
├── contexts/           # ミーティングノート等
│
└── (将来: 本番システムコード)
```

## 開発

### プロトタイプの起動

```bash
cd prototype
npm install
npm run dev
```

- 企業側ポータル: http://localhost:5173
- 事業所側ポータル: http://localhost:5174

### 仕様書サイトの起動

```bash
cd docs
npm install
npm run dev
```

- 仕様書サイト: http://localhost:3002

## 関連ドキュメント

- [プロトタイプ企画書](./prototype/docs/企画書/)
- [本番システム仕様書](./docs/) (Nextra)
