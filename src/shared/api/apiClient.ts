/**
 * @概要 APIクライアントの設定モジュール
 * @責務 axiosインスタンスを生成し、ベースURLやデフォルトヘッダーを設定する
 * @補足 json-serverはポート3001で起動する想定（npm run server で起動）
 *       全てのAPI呼び出しはこのクライアントを経由することでベースURLを一元管理できる
 */
import axios from 'axios'

// json-serverのベースURLを設定したaxiosインスタンスを作成
const apiClient = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
})

export default apiClient
