# テスト等練習サイト（実験実装）

配信するもの：`index.html` / `css/` / `js/` / `data/`（`src/` は画面の元ソースで、配信は不要）

## ファイル
- `js/data-kanji.js` 漢字の問題データ（テスト範囲の定義つき）
- `data/target1900.js` 英単語帳（ターゲット1900）。ログインすると端末に自動登録される。外すときは index.html の該当行を消す
- `js/engine-core.js` 出題の重み・再出題・習熟段階・進捗の符号化
- `js/engine-subjects.js` 科目ごとの問題づくり（漢字・英単語・数学・自作）。数学の分野は `MATH_GROUPS`、式は `MATH_TEMPLATES`
- `js/net-store.js` 通信・端末内保存・同期（**バックエンドとの通信はここに集約**）
- `src/app.jsx` 画面。`js/app.js` はこれを変換したもの（`npx @babel/cli --presets @babel/preset-react src/app.jsx -o js/app.js`）
- `css/app.css` Tailwind を事前生成したもの（外部CDN不要）

## 科目を足すには
1. `js/engine-subjects.js` の `SUBJECTS` に科目を1つ足す（`dirs` / `formOf` / `make` / `judge`。手書きで答えるなら `hand`、計算用メモなら `scratch`）
2. `src/app.jsx` の `SUBJECT_INFO` と `SUBJECT_ORDER` に表示名を足す
3. `defaultCfg` と、設定画面の入力欄（`renderConfig` 内）を足す
ホームのタイルは自動で増える。漢字のテストを足すときは `data-kanji.js` の `SET_DEFS` に1行（`group` で見出しをまとめられる）。
