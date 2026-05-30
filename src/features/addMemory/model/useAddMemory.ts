/**
 * @概要 思い出追加機能のカスタムフック
 * @責務 新しい思い出を作成するAPIコールと状態管理を担当する
 * @補足 addMemoryの引数をMemoryFormData型にすることで
 *       tripIdを含む全必須フィールドの存在をTypeScriptが保証する
 */
import { useState } from 'react'
import { createMemory } from '../../../entities/memory/api/memoryApi'
import type { MemoryFormData } from '../../../entities/memory/model/types'

/** useAddMemoryフックの戻り値の型 */
interface UseAddMemoryResult {
  addMemory: (memoryData: MemoryFormData) => Promise<void>
  loading: boolean
  error: string | null
}

/**
 * 思い出追加ロジックを提供するカスタムフック
 * @param onSuccess - 追加成功時のコールバック（省略可）
 */
const useAddMemory = (onSuccess?: () => void): UseAddMemoryResult => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const addMemory = async (memoryData: MemoryFormData): Promise<void> => {
    setLoading(true)
    setError(null)
    try {
      await createMemory(memoryData)
      onSuccess?.()
    } catch {
      setError('思い出の追加に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  return { addMemory, loading, error }
}

export default useAddMemory
