/**
 * @概要 旅行データ管理カスタムフック
 * @責務 旅行一覧データのフェッチ・状態管理・再取得機能をまとめて提供する
 * @補足 useState<Trip[]>のようにジェネリクスで状態の型を明示する
 *       UseTripsResultインターフェースで戻り値の型を定義し、型安全性を高める
 */
import { useState, useEffect, useCallback } from 'react'
import * as tripApi from '../api/tripApi'
import type { Trip } from './types'

/** useTripsフックの戻り値の型 */
interface UseTripsResult {
  trips: Trip[]
  loading: boolean
  error: string | null    // エラーなし時はnull
  refetch: () => void
}

/**
 * 旅行一覧データを管理するカスタムフック
 */
const useTrips = (): UseTripsResult => {
  // ジェネリクスで状態の型を明示することでTypeScriptの型推論が正確になる
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const fetchTrips = useCallback(async (): Promise<void> => {
    setLoading(true)
    setError(null)
    try {
      const response = await tripApi.getTrips()
      // response.data は Trip[] 型として推論される（tripApi.tsのジェネリクス指定による）
      setTrips(response.data)
    } catch {
      setError('旅行データの取得に失敗しました')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTrips()
  }, [fetchTrips])

  return { trips, loading, error, refetch: fetchTrips }
}

export default useTrips
