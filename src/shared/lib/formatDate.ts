/**
 * @概要 日付フォーマットユーティリティ
 * @責務 ISO日付文字列を日本語表示形式に変換するヘルパー関数を提供する
 * @補足 sharedレイヤーのlibはどのレイヤーからも使用できる純粋な関数を格納する
 *       戻り値の型を明示することでTypeScriptの型安全性を活かす
 */

/**
 * ISO日付文字列を日本語表示形式に変換する
 * @param dateString - ISO形式の日付文字列 (例: "2024-03-20")
 * @returns フォーマット済み日付文字列 (例: "2024年3月20日")、未定義時は空文字
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * 2つの日付から旅行期間の文字列を生成する
 * @param startDate - 開始日 (例: "2024-03-20")
 * @param endDate - 終了日 (例: "2024-03-24")
 * @returns 期間文字列 (例: "2024年3月20日 〜 2024年3月24日")
 */
export const formatDateRange = (startDate: string, endDate: string): string => {
  return `${formatDate(startDate)} 〜 ${formatDate(endDate)}`
}

/**
 * 旅行の泊数を計算する
 * @param startDate - 開始日
 * @param endDate - 終了日
 * @returns 泊数（整数）
 */
export const calcNights = (startDate: string, endDate: string): number => {
  const start = new Date(startDate)
  const end = new Date(endDate)
  // ミリ秒差を日数に変換する
  const diffTime = Math.abs(end.getTime() - start.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}
