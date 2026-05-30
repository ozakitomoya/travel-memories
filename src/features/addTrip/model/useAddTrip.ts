/**
 * @概要 旅行追加機能のカスタムフック
 * @責務 新しい旅行を作成するAPIコールと状態管理（loading/error）を担当する
 * @補足 addTripの引数をTripFormData型にすることで
 *       必要なフィールドが全て揃っているかをTypeScriptがコンパイル時にチェックする
 */
import { useState } from 'react'
import { createTrip } from '../../../entities/trip/api/tripApi'
import type { TripFormData } from '../../../entities/trip/model/types'

/** useAddTripフックの戻り値の型 */
interface UseAddTripResult {
  addTrip: (tripData: TripFormData) => Promise<void>
  loading: boolean
  error: string | null
}

/**
 * 旅行追加ロジックを提供するカスタムフック
 * @param onSuccess - 追加成功時に呼び出されるコールバック（省略可）
 */
const useAddTrip = (onSuccess?: () => void): UseAddTripResult => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  /**
   * 旅行を追加する非同期関数
   * TripFormData型の引数を要求するため、必須フィールドの漏れをコンパイル時に検出できる
   */
  const addTrip = async (tripData: TripFormData): Promise<void> => {
    setLoading(true)
    setError(null)
    try {
      await createTrip(tripData)
      onSuccess?.()
    } catch {
      setError('旅行の追加に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  return { addTrip, loading, error }
}

export default useAddTrip
