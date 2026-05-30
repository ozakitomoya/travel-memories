/**
 * @概要 Viteビルド設定ファイル
 * @責務 Viteの開発サーバーとビルドの設定を行う
 * @補足 TypeScript化に伴いvite.config.jsからvite.config.tsへリネーム
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
