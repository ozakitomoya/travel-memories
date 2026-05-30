/**
 * @概要 空状態表示コンポーネント
 * @責務 データが存在しない場合の空状態をユーザーにわかりやすく伝える
 * @補足 MUI v9ではBoxのCSS省略記法が廃止。colorも含め全CSSをsx経由で指定する
 *       iconプロパティはReact.ReactNode型でJSX要素を受け取ることができる
 */
import React from 'react'
import { Box, Typography } from '@mui/material'
import InboxIcon from '@mui/icons-material/Inbox'

/** EmptyStateコンポーネントのProps型 */
interface EmptyStateProps {
  message?: string
  icon?: React.ReactNode
}

/**
 * データが空の状態を表示するコンポーネント
 */
const EmptyState: React.FC<EmptyStateProps> = ({
  message = 'データがありません',
  icon,
}) => {
  return (
    // MUI v9: color="text.secondary" も sx 内に記述する
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 200,
        gap: 1,
        color: 'text.secondary',
      }}
    >
      {icon ?? <InboxIcon sx={{ fontSize: 60 }} />}
      <Typography variant="body1">{message}</Typography>
    </Box>
  )
}

export default EmptyState
