/**
 * @概要 MUIテーマプロバイダーコンポーネント
 * @責務 アプリ全体にMUIのテーマを適用し、CSSリセットを行う
 * @補足 childrenの型をReact.ReactNodeと明示することで
 *       JSX要素・文字列・配列など全てのReactレンダリング可能な値を受け取れる
 */
import React from 'react'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'

// MUIデフォルトテーマを使用（カスタマイズする場合はここで設定）
const theme = createTheme({
  // palette: { primary: { main: '#1976d2' } } などでカラーカスタマイズ可能
})

/** AppThemeProviderコンポーネントのProps型 */
interface AppThemeProviderProps {
  children: React.ReactNode  // あらゆるReact要素を受け取る
}

/**
 * アプリ全体をラップするテーマプロバイダーコンポーネント
 */
const AppThemeProvider: React.FC<AppThemeProviderProps> = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      {/* CssBaselineはブラウザのデフォルトスタイルを正規化する */}
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}

export default AppThemeProvider
