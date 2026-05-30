/**
 * @概要 旅行エンティティのAPIモジュール
 * @責務 旅行データに関するCRUD操作をAPIクライアント経由で実行する
 * @補足 axiosのget/post/put/deleteにジェネリクス<T>を指定することで
 *       レスポンスデータの型が response.data: T として推論される
 */
import apiClient from '../../../shared/api/apiClient'
import type { Trip, TripFormData } from '../model/types'

/**
 * 全旅行データを取得する (GET /trips)
 * 戻り値の型は AxiosResponse<Trip[]> となり response.data は Trip[] と推論される
 */
export const getTrips = () =>
  apiClient.get<Trip[]>('/trips')

/**
 * 指定IDの旅行データを取得する (GET /trips/:id)
 * @param id - 旅行ID（number型を明示）
 */
export const getTripById = (id: number) =>
  apiClient.get<Trip>(`/trips/${id}`)

/**
 * 新しい旅行を作成する (POST /trips)
 * @param tripData - TripFormData型（idを含まない旅行データ）
 */
export const createTrip = (tripData: TripFormData) =>
  apiClient.post<Trip>('/trips', tripData)

/**
 * 旅行データを更新する (PUT /trips/:id)
 * @param id - 旅行ID
 * @param tripData - Partial<TripFormData>型で一部フィールドのみの更新も可能
 */
export const updateTrip = (id: number, tripData: Partial<TripFormData>) =>
  apiClient.put<Trip>(`/trips/${id}`, tripData)

/**
 * 旅行を削除する (DELETE /trips/:id)
 * @param id - 旅行ID
 */
export const deleteTrip = (id: number) =>
  apiClient.delete<void>(`/trips/${id}`)
