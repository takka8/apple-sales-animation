# 売上推移棒グラフアニメーション

Remotionを使用した2016-2024年の売上データの棒グラフアニメーション動画プロジェクトです。

## 📋 プロジェクト構成

```
sample3/
├── src/
│   ├── index.js          # エントリーポイント
│   ├── Root.jsx          # Remotionのルートコンポーネント
│   └── BarChart.jsx      # 棒グラフアニメーションコンポーネント
├── public/               # 静的ファイル用フォルダ
└── package.json
```

## 🚀 使い方

### 1. プレビュー（Remotion Studio）

開発サーバーを起動してブラウザでプレビュー:

```bash
npm start
```

ブラウザで `http://localhost:3000` が自動的に開きます。

### 2. 動画のレンダリング

MP4動画として出力:

```bash
npm run build BarChart out/barchart.mp4
```

または、特定の設定でレンダリング:

```bash
npx remotion render BarChart out/barchart.mp4 --codec h264
```

## 🎨 アニメーションの特徴

- **スプリングアニメーション**: 棒グラフが地面からニョキニョキ生えてくる
- **時差アニメーション**: 各棒が順番にアニメーション開始
- **滑らかな動き**: Remotionのspring関数で自然な動き
- **値の表示**: 各棒の上に売上金額を表示

## ⚙️ カスタマイズ

### アニメーション時間の調整

`src/Root.jsx` の `durationInFrames` を変更:

```jsx
durationInFrames={180}  // 6秒 (30fps)
```

### 解像度の変更

`src/Root.jsx` の `width` と `height` を変更:

```jsx
width={1920}
height={1080}
```

### データの変更

`src/Root.jsx` の `defaultProps.salesData` を編集してください。

## 📦 依存関係

- remotion: ^4.0.375
- react: ^19.2.0
- react-dom: ^19.2.0

## 📝 注意事項

- Node.js 18以上が必要です
- 動画のレンダリングには時間がかかる場合があります
- 初回起動時はブラウザでキャッシュの構築が行われます
