/**
 * @概要 思い出削除機能のカスタムフック
 * @責務 指定した思い出をAPIから削除する処理と状態管理を担当する
 * @補足 number型の引数制約により、誤った型の値が渡された場合を
 *       TypeScriptのコンパイルエラーとして早期検出できる
 */
import { useState } from 'react'
import { deleteMemory } from '../../../entities/memory/api/memoryApi'

/** useDeleteMemoryフックの戻り値の型 */
interface UseDeleteMemoryResult {
  removeMemory: (id: number) => Promise<void>
  loading: boolean
  error: string | null
}

/**
 * 思い出削除ロジックを提供するカスタムフック
 * @param onSuccess - 削除成功時のコールバック（省略可）
 */
const useDeleteMemory = (onSuccess?: () => void): UseDeleteMemoryResult => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const removeMemory = async (id: number): Promise<void> => {
    setLoading(true)
    setError(null)
    try {
      await deleteMemory(id)
      onSuccess?.()
    } catch {
      setError('思い出の削除に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  return { removeMemory, loading, error }
}

export default useDeleteMemory
