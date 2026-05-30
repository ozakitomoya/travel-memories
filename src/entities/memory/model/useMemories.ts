/**
 * @概要 思い出データ管理カスタムフック
 * @責務 指定した旅行IDに紐づく思い出データのフェッチと状態管理を行う
 * @補足 tripId引数の型をnumber | nullにすることで
 *       旅行未選択（null）の状態をTypeScriptで型安全に表現できる
 */
import { useState, useEffect, useCallback } from 'react'
import * as memoryApi from '../api/memoryApi'
import type { Memory } from './types'

/** useMemoriesフックの戻り値の型 */
interface UseMemoriesResult {
  memories: Memory[]
  loading: boolean
  error: string | null
  refetch: () => void
}

/**
 * 特定の旅行の思い出一覧を管理するカスタムフック
 * @param tripId - 取得対象の旅行ID（nullの場合はフェッチしない）
 */
const useMemories = (tripId: number | null): UseMemoriesResult => {
  const [memories, setMemories] = useState<Memory[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const fetchMemories = useCallback(async (): Promise<void> => {
    // tripIdがnullの場合はAPIコールしない（型ガードで安全にチェック）
    if (tripId === null) return
    setLoading(true)
    setError(null)
    try {
      const response = await memoryApi.getMemoriesByTripId(tripId)
      setMemories(response.data)
    } catch {
      setError('思い出データの取得に失敗しました')
    } finally {
      setLoading(false)
    }
  }, [tripId])

  useEffect(() => {
    fetchMemories()
  }, [fetchMemories])

  return { memories, loading, error, refetch: fetchMemories }
}

export default useMemories
