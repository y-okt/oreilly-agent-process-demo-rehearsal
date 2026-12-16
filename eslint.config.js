// lint の基本の設定。eslint の推奨と、TypeScript の推奨だけを入れる。
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/', '.eval/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    // Node で動くスクリプト。control-dashboard.mjs は、ブラウザの中で動かすコードも含む。
    files: ['**/*.{js,mjs}'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  { rules: { 'no-empty': ['error', { allowEmptyCatch: true }] } },
  {
    // ページとコンポーネントは、サーバーから直接取らない。取るときは src/lib の hook（useServerData を使うもの）を通す。
    files: ['src/pages/**', 'src/components/**'],
    rules: {
      'no-restricted-globals': ['error', { name: 'fetch', message: 'ページからは fetch を直接呼ばず、src/lib の hook（useCustomerOrders など）を使ってください。古い応答を捨てるためです。' }],
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['**/lib/customers*'], importNames: ['fetchCustomerOrders'], message: 'ページからは fetchCustomerOrders を直接呼ばず、useCustomerOrders を使ってください。古い応答を捨てるためです。' }] },
      ],
    },
  },
);
