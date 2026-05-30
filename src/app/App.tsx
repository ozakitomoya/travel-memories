/**
 * @概要 アプリケーションのルートコンポーネント
 * @責務 各プロバイダーで全体をラップし、メインページを表示する
 * @補足 React.FCは「Function Component」の型エイリアスで
 *       戻り値が JSX.Element | null であることを型で保証する
 */
import React from 'react'
import AppThemeProvider from './providers/AppThemeProvider'
import MainPage from '../pages/MainPage'

/**
 * アプリのルートコンポーネント
 */
const App: React.FC = () => {
  return (
    <AppThemeProvider>
      <MainPage />
    </AppThemeProvider>
  )
}

export default App
