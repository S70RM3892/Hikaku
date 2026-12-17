// 1ファイル完結の dist/index.html を作る（CSS/JS インライン）
import { execSync } from "node:child_process";
import { build } from "esbuild";
import fs from "node:fs";
const root = new URL("..", import.meta.url).pathname;
process.chdir(root);
execSync("npx tailwindcss -i src/input.css -o dist/app.css --minify", { stdio: "inherit" });
await build({
  entryPoints: ["src/main.tsx"], bundle: true, minify: true, format: "iife", target: "es2019",
  outfile: "dist/app.js", define: { "process.env.NODE_ENV": '"production"' }, jsx: "automatic",
});
const css = fs.readFileSync("dist/app.css", "utf8");
const js = fs.readFileSync("dist/app.js", "utf8").replace(/<\/script/gi, "<\\/script");
const html = `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>入試難易度比較</title>
<meta name="claude:search" content="旧帝大と上位国公立大学の前期日程の入試難易度を、2つの大学・学部を選んで同じレイアウトで比べるページ。偏差値・共通テストボーダー・志願倍率・配点・合格最低点を並べ、共通テスト得点率ごとの2次試験の必要割合を自動計算する。比較カードは画像として保存できる。">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>${css}</style></head>
<body><div id="root"><p style="font:16px sans-serif;padding:24px;color:#334155">入試難易度比較を読み込み中…</p></div>
<script>${js}</script></body></html>`;
fs.writeFileSync("dist/index.html", html);
console.log("dist/index.html", (html.length / 1024).toFixed(0) + " KB");
