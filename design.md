# Design — 推しくらべ（Oshi Check）公式サイト

このサイトの全ページが読む、固定の設計。ページごとに作り直さず、足りなければここを直す。
（2026-10 刷新。作業記録と書き出しスクリプト `build.py` / `check.py` はサイトの外の社内作業フォルダにある）

## 発想の芯
推しくらべは「ふたりの推しの**共通部分（集合の交わり）だけ**を見せる」アプリ（PSI）。
だからサイトの図も文の並びも**ベン図の領域**で組む。
- 重なり（レンズ）＝ふたりに見えるもの
- 三日月（片方だけ）＝お互いに見えないもの
- 外側＝サーバーを通らない・残らない

## Genre
atmospheric（暗い紺の夜・消費者向け）。アプリの画面と同じ地色。

## Macrostructure family
- トップ（index）：Map-Diagram＝ヒーローの集合図 → 「とは」（OAuth 審査用の原文） → 領域ごとの台帳 → 実画面つき3ステップ → 入手 → YouTube API の注記
- 法務（privacy*）：Long Document＝本文は一字も変えない。左に見出しから自動で作る目次（72rem 以上）

## Theme（`tokens.css` が正）
- `--color-paper`  oklch(18.5% 0.045 277)＝#0E1026（ストア用スクリーンショットの地と同じ）
- `--color-ink`    oklch(97% 0.015 282) ／ `--color-ink-2` oklch(82.6% 0.055 279)（紙の上で 10.87:1）
- `--color-rule`   oklch(35.6% 0.101 275)
- `--color-you`    oklch(83.2% 0.102 232)＝あなたの集合（アプリのタイトル文字の始点色 #7FD4FF）
- `--color-them`   oklch(80.7% 0.139 345)＝相手の集合（同 終点色 #FF9AD5）
- `--color-match`  oklch(85.8% 0.138 81)＝重なり・主要導線・フォーカス（「相手とつなぐ」ボタンの黄〜橙）
- 3色は**意味の色**。you / them は図と下線だけ、match は重なり・CTA・フォーカスだけに使う。

## Typography
- Display：**Yusei Magic** 400（アプリのタイトル画像と同じ書体・OFL）。Google Fonts の `text=` で使う字だけ配る（71字・約11KB）。字を足したら `build.py --subset` で取り直す。
- Body：OS の日本語ゴシック（Hiragino / Noto Sans JP / Yu Gothic）。ko・zh-Hant・en は `:lang()` で各言語の OS 書体。
- 見出しは立体（斜体なし）。H1 は1行・`white-space: nowrap`・幅で縮む。
- 法務ページの見出しは多言語なので Display を使わず本文書体の太字。

## Spacing
4pt の名前つきスケール（`--space-3xs`〜`--space-4xl`）。素の値を書かない。

## Motion
- 1つだけ：ヒーローの2つの円が左右から寄り、重なりが灯る（transform / opacity のみ・1回だけ）。
- `prefers-reduced-motion: reduce` では動かさず最終状態を出す。
- ほかはホバーの色変化（120ms）だけ。スクロール連動の演出はしない。

## CTA voice
- 主：Apple 公式の App Store バッジ（`img/appstore-badge-ja.svg`＝おにコレのサイトに既にある公式品を流用）＋「iOS アプリ・無料（App内課金あり）」
- 副：上端の `App Store` 細枠ピル（match 色）

## 画像
実物だけ：アプリアイコン（`icon.png` を縮小）、ストア掲載用スクリーンショットの画面部分を切り抜いたもの
（出典＝製品リポジトリのストア素材 `docs/store/iphone69/framed_{1,3,4}_*.png`）。偽の端末枠は描かない。

## Pages MUST share
ワードマーク（アイコン＋Yusei Magic の「推しくらべ」）／上端の並び／色トークン／フォーカスリング／横スクロール 0。

## 触らないもの
`CNAME`・`app-ads.txt`・`google*.html`・既存 HTML のパス・index の canonical・法務ページ `<main>` 内のテキスト。
法務ページは `build.py` が git `main` の版から「包み」だけ変えて書き出す（本文一致は `check.py` が照合）。

## Exports
`tokens.css` がそのまま書き出し物（CSS カスタムプロパティ）。
