/**
 * @概要 アプリヘッダーウィジェット
 * @責務 アプリ上部に固定表示するAppBarを提供する
 * @補足 DRAWER_WIDTHをexportしてNavigationSidebarと共有する
 *       as constを使ってreadonlyな数値型リテラルとして型を固める
 */
import React from 'react'
import { AppBar, Toolbar, Typography } from '@mui/material'
import FlightIcon from '@mui/icons-material/Flight'

// サイドバーの幅の定数（NavigationSidebarでも使用するためエクスポート）
// as const でリテラル型 240 として型付けされる（numberではなく具体的な値の型）
export const DRAWER_WIDTH = 240 as const

/** AppHeaderコンポーネントのProps型 */
interface AppHeaderProps {
  title?: string  // 省略時はデフォルト値を使用
}

/**
 * アプリ上部のヘッダーコンポーネント
 */
const AppHeader: React.FC<AppHeaderProps> = ({ title = '旅行の思い出アプリ' }) => {
  return (
    <AppBar
      position="fixed"
      sx={{
        // サイドバー分だけ幅を縮めて右側だけに表示する
        width: `calc(100% - ${DRAWER_WIDTH}px)`,
        ml: `${DRAWER_WIDTH}px`,
      }}
    >
      <Toolbar>
        <FlightIcon sx={{ mr: 1 }} />
        <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold' }}>
          {title}
        </Typography>
      </Toolbar>
    </AppBar>
  )
}

export default AppHeader
