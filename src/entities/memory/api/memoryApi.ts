/**
 * @概要 思い出エンティティのAPIモジュール
 * @責務 思い出データに関するCRUD操作をAPIクライアント経由で実行する
 * @補足 getMemoriesByTripIdではクエリパラメータ(?tripId=)でフィルタリングする
 *       ジェネリクスでレスポンスデータ型を指定し型安全なAPIコールを実現する
 */
import apiClient from '../../../shared/api/apiClient'
import type { Memory, MemoryFormData } from '../model/types'

/**
 * 特定の旅行に属する思い出を全て取得する (GET /memories?tripId=:tripId)
 * @param tripId - フィルタリングする旅行ID
 */
export const getMemoriesByTripId = (tripId: number) =>
  apiClient.get<Memory[]>(`/memories?tripId=${tripId}`)

/**
 * 全思い出データを取得する (GET /memories)
 * ダッシュボードの件数集計に使用する
 */
export const getAllMemories = () =>
  apiClient.get<Memory[]>('/memories')

/**
 * 新しい思い出を作成する (POST /memories)
 * @param memoryData - MemoryFormData型（idを含まない思い出データ）
 */
export const createMemory = (memoryData: MemoryFormData) =>
  apiClient.post<Memory>('/memories', memoryData)

/**
 * 思い出を削除する (DELETE /memories/:id)
 * @param id - 思い出ID
 */
export const deleteMemory = (id: number) =>
  apiClient.delete<void>(`/memories/${id}`)
