/**
 * @概要 旅行エンティティの型定義
 * @責務 旅行データの構造をTypeScriptのinterfaceで定義する
 * @補足 TripFormDataはidを除いた型でPOSTリクエスト時のデータ型として使用する
 *       Omit<T, K>は特定のプロパティを除いた型を生成するTypeScriptのユーティリティ型
 */

/**
 * 旅行データの型
 * db.jsonの trips 配列の各要素と対応する
 */
export interface Trip {
  id: number
  title: string
  destination: string
  startDate: string   // ISO形式: "YYYY-MM-DD"
  endDate: string     // ISO形式: "YYYY-MM-DD"
  description: string
  coverImage: string
  tags: string[]
}

/**
 * 旅行作成時のフォームデータ型
 * idはjson-serverが自動付与するため除外する
 */
export type TripFormData = Omit<Trip, 'id'>
