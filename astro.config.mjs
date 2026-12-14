import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  // TODO: 本番ドメインが決まったら差し替え
  site: 'https://www.example.com',
  // React は lucide-react のアイコンを HTML に書き出すためだけに使用（client: 指定なし＝ブラウザにJSは送らない）
  integrations: [react()],
  vite: {
    // 標準の PUBLIC_ に加えて NEXT_PUBLIC_ で始まる環境変数もページから読めるようにする
    // （.env.local の NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY を使うため）
    envPrefix: ['PUBLIC_', 'NEXT_PUBLIC_'],
  },
});
