/**
 * @概要 エラーメッセージコンポーネント
 * @責務 APIエラーなどの異常状態をユーザーに視覚的に通知する
 * @補足 messageプロパティの型をstringと明示することで
 *       誤った型を渡した場合にコンパイルエラーで検出できる
 */
import React from 'react'
import { Alert, Box } from '@mui/material'

/** ErrorMessageコンポーネントのProps型 */
interface ErrorMessageProps {
  message?: string
}

/**
 * エラー情報を表示するコンポーネント
 */
const ErrorMessage: React.FC<ErrorMessageProps> = ({ message = 'エラーが発生しました' }) => {
  return (
    <Box sx={{ my: 2 }}>
      {/* severity="error"でMUIの赤色アラートスタイルが適用される */}
      <Alert severity="error">{message}</Alert>
    </Box>
  )
}

export default ErrorMessage
