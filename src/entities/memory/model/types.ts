/**
 * @概要 思い出エンティティの型定義
 * @責務 思い出データの構造をTypeScriptのinterfaceで定義する
 * @補足 MemoryFormDataはidを除いた型でPOSTリクエスト時のデータ型として使用する
 *       tripIdで旅行との関連（リレーション）を表現している
 */

/**
 * 思い出データの型
 * db.jsonの memories 配列の各要素と対応する
 */
export interface Memory {
  id: number
  tripId: number      // 紐づく旅行のID（外部キー相当）
  title: string
  description: string
  date: string        // ISO形式: "YYYY-MM-DD"
  imageUrl: string
  tags: string[]
}

/**
 * 思い出作成時のフォームデータ型
 * idはjson-serverが自動付与するため除外する
 */
export type MemoryFormData = Omit<Memory, 'id'>
