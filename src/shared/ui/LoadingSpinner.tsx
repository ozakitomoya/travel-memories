/**
 * @概要 ローディングスピナーコンポーネント
 * @責務 データ取得中などの処理中状態を視覚的に表示する
 * @補足 MUI v9ではBoxのCSS省略記法（display="flex"等）が廃止されたため
 *       全CSSプロパティをsx={{ }}オブジェクト内に記述する必要がある
 */
import React from 'react'
import { Box, CircularProgress, Typography } from '@mui/material'

/** LoadingSpinnerコンポーネントのProps型 */
interface LoadingSpinnerProps {
  message?: string
}

/**
 * ローディング中に表示するスピナーコンポーネント
 */
const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message = '読み込み中...' }) => {
  return (
    // MUI v9: display/flexDirection等は sx={{ }} 内に記述する
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 200,
        gap: 2,
      }}
    >
      <CircularProgress />
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
    </Box>
  )
}

export default LoadingSpinner
