# 入試難易度比較（前期日程）

旧帝大と上位国公立大学の前期日程の入試難易度を、2つの大学・学部を選んで同じレイアウトで比べるページ（React + Tailwind CSS）。

- `index.html` … ビルド済みの1ファイル版（GitHub Pages で公開）
- `src/UnivCompare.tsx` … 本体。データは `// <<<DATA-START>>>` 〜 `// <<<DATA-END>>>` の `UNIVERSITY_DATA` を直接編集
- `data/group*.json` … 収集した元データ（出典URL・データ種別フラグ付き）

## 更新手順

```sh
npm install
node scripts/merge.mjs data   # data/*.json を UNIVERSITY_DATA に反映
npm run build && npm test
cp dist/index.html index.html
```

数値は目安です。出願時は必ず各大学の最新募集要項を確認してください。
