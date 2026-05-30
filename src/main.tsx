/**
 * @概要 アプリケーションのエントリーポイント
 * @責務 ReactアプリケーションをルートのDOM要素にマウントする
 * @補足 document.getElementById('root') は HTMLElement | null を返すため
 *       TypeScriptでは null チェックが必要だが、ここでは !（非nullアサーション）を使う
 *       index.html に <div id="root"> が必ず存在することが保証されているため安全
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App.tsx'
import './index.css'

// ! (非nullアサーション演算子) でnullでないことをTypeScriptに伝える
// getElementById が null を返すことはないが、TypeScriptは可能性を指摘するため必要
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
