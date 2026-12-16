# カード #2 の検証：共通の hook と lint

## 期待

- 顧客の注文を読み込んでいる間に「次の顧客」を押しても、見出しの顧客の注文が出る。
- ページから `fetch` と `fetchCustomerOrders` を直接呼ぶと、`pnpm lint` がエラーになる。

## 手順

1. 「久保 達也」の応答だけを3秒遅らせ、`reset` → `customer "久保 達也"` → `next` → `idle` を10回。前は #1 の修正も入っていない main、後はこのカードのコード。
2. `src/pages/SettingsPage.tsx` に `fetch` の呼び出しを1行、`src/pages/Probe.tsx` に `fetchCustomerOrders` の import を足して、`pnpm lint` を流す。確かめた後で2つとも戻す。

## 実際

「見出しが久保田 弘で、注文の一覧が ORD-0061 から始まる」を満たさなかった回数。

- 前：10回中10回。見出しは久保田 弘、一覧は ORD-0049（久保 達也の注文）から始まった
- 後：10回中0回

このカードの直前は #1 で直っているので、この件数で見ているのは、共通の hook に替えても #1 と同じ動きのままかどうか。
- lint は、足した2か所ともエラーで止めた

## 証拠

| 前 | 後 |
|---|---|
| ![前](before-top.png) | ![後](after-top.png) |

```text
src/pages/Probe.tsx
  1:10  error  'fetchCustomerOrders' import from '../lib/customers.ts' is restricted from being used by a pattern. ページからは fetchCustomerOrders を直接呼ばず、useCustomerOrders を使ってください。古い応答を捨てるためです。  no-restricted-imports

src/pages/SettingsPage.tsx
  20:1  error  Unexpected use of 'fetch'. ページからは fetch を直接呼ばず、src/lib の hook（useCustomerOrders など）を使ってください。古い応答を捨てるためです。  no-restricted-globals

✖ 2 problems (2 errors, 0 warnings)
```

`pnpm typecheck`・`pnpm lint`・`pnpm check:feature-map`・`pnpm build` は通った。

確かめていないこと：`window.fetch` や `globalThis.fetch` と書いた呼び出し（この lint の規則では止まらない）。
