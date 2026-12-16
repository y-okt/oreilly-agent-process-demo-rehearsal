# カード #2 の計画：データの取り方を1つにして、外れたら lint で止める

## 目的

読み込み中に別の顧客へ移っても、前の顧客の応答で画面が上書きされない。次に足す画面でも同じになる。

## 変える所

1. 古い応答を捨てる処理を入れた、データを取る共通の hook（`src/lib/useServerData.ts`）を作る。
2. 顧客の画面は、その hook を使う `useCustomerOrders` に替える。
3. `src/pages/` と `src/components/` から `fetch` と `fetchCustomerOrders` を直接呼んだら、lint をエラーにする。lint の設定（`eslint.config.js`）は、人が入れる。
4. AGENTS.md に1行足すかは、足さない状態で測ってから決める。このカードでは足さない。

## 触らない範囲

集計の式、金額の書式、Feature Map。ダッシュボードと設定の画面（サーバーから取っていない）。

## 確かめ方

- 「久保 達也」の応答だけを3秒遅らせ、読み込み中に「次の顧客」を押す。見出しが「久保田 弘」、注文の一覧が ORD-0061 から始まること。変える前と後で10回ずつ数える。
- ページに `fetch` の直接の呼び出しを1行足すと、`pnpm lint` がエラーになること。確かめたら戻す。
- `pnpm typecheck`・`pnpm lint`・`pnpm check:feature-map`・`pnpm build` が通ること。
