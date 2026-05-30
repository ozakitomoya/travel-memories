/**
 * @概要 旅行削除機能のカスタムフック
 * @責務 指定した旅行をAPIから削除する処理と状態管理を担当する
 * @補足 removeTripの引数をnumber型に限定することで
 *       文字列や未定義値の誤渡しをTypeScriptがコンパイル時に防ぐ
 */
import { useState } from 'react'
import { deleteTrip } from '../../../entities/trip/api/tripApi'

/** useDeleteTripフックの戻り値の型 */
interface UseDeleteTripResult {
  removeTrip: (id: number) => Promise<void>
  loading: boolean
  error: string | null
}

/**
 * 旅行削除ロジックを提供するカスタムフック
 * @param onSuccess - 削除成功時のコールバック（省略可）
 */
const useDeleteTrip = (onSuccess?: () => void): UseDeleteTripResult => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const removeTrip = async (id: number): Promise<void> => {
    setLoading(true)
    setError(null)
    try {
      await deleteTrip(id)
      onSuccess?.()
    } catch {
      setError('旅行の削除に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  return { removeTrip, loading, error }
}

export default useDeleteTrip
